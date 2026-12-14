/** One component per exercise type. Each reports a Result once, then the player takes over. */
import { useQuery } from '@tanstack/react-query';
import { useEffect, useState, type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { Pressable, TextInput, View, useWindowDimensions } from 'react-native';
import Animated, { FadeInDown, interpolate, useAnimatedStyle, useReducedMotion, useSharedValue, withSpring } from 'react-native-reanimated';
import { AudioButton, AudioPair } from '@/components/AudioButton';
import { Button } from '@/components/Button';
import { DrawPad } from '@/components/DrawPad';
import { ExerciseShell } from '@/components/ExerciseShell';
import { SentenceRow, Translation } from '@/components/Sentence';
import { SentenceBuilder } from '@/components/SentenceBuilder';
import { StrokeAnimation } from '@/components/StrokeAnimation';
import { T } from '@/components/T';
import { TappableText } from '@/components/TappableText';
import { Row, Shake, Wrap } from '@/components/ui';
import { getChar, getDialogue, getGrammar, getKanji, getSentence, lookup, pickL10n, spoken, unspaced } from '@/data';
import { toRomaji } from '@/lib/kana';
import { normalize, pronunciationScore, shuffle } from '@/lib/text';
import { plain, readingOf } from '@/lib/tokenizer';
import { audio, sfx } from '@/services/audio';
import { haptic } from '@/services/haptics';
import { speechAvailable, useSpeech } from '@/services/speech';
import { localize } from '@/services/translate';
import { useFullAccess } from '@/services/purchases';
import { useSettings } from '@/stores/settings';
import { radius, useTargetFont, useTheme } from '@/theme';
import type { Exercise, Option } from '@/types';

export interface Result { correct: boolean; passive?: boolean; answer?: string }
type Of<K extends Exercise['type']> = Extract<Exercise, { type: K }>;
interface Props<K extends Exercise['type']> { ex: Of<K>; lang: string; onDone: (r: Result) => void; locked: boolean }
const PASS_SCORE = 70;
const PASSIVE_DONE: Result = { correct: true, passive: true };

export function ExerciseView({ ex, ...p }: { ex: Exercise; lang: string; onDone: (r: Result) => void; locked: boolean }) {
  switch (ex.type) {
    case 'mcq': return <Mcq ex={ex} {...p} />;
    case 'listen': return <Listen ex={ex} {...p} />;
    case 'listenType': return <ListenType ex={ex} {...p} />;
    case 'build': return <Build ex={ex} {...p} />;
    case 'fill': return <Fill ex={ex} {...p} />;
    case 'match': return <Match ex={ex} {...p} />;
    case 'flash': return <Flash ex={ex} {...p} />;
    case 'speak': return <Speak ex={ex} {...p} />;
    case 'dialogue': return <DialogueView ex={ex} {...p} />;
    case 'kanji': return <Kanji ex={ex} {...p} />;
    case 'trace': return <Trace ex={ex} {...p} />;
    case 'showChar': return <ShowChar ex={ex} {...p} />;
    case 'explain': return <Explain ex={ex} {...p} />;
    case 'note': return <Note ex={ex} {...p} />;
  }
}

const isTarget = (s: string) => /[ぁ-ゖァ-ヶー㐀-鿿가-힣]/.test(s);

/** Big selectable answer. Target-language options speak when tapped and carry their own speaker. */
function OptionTile({ o, state, onPress, lang, locked, compact }: { o: Option; state: 'idle' | 'picked' | 'right' | 'wrong'; onPress: () => void; lang: string; locked: boolean; compact?: boolean }) {
  const { c } = useTheme();
  const [border, bg] = { idle: [c.line, c.surface], picked: [c.primary, c.primarySoft], right: [c.successDeep, c.successSoft], wrong: [c.accentDeep, c.accentSoft] }[state];
  const target = isTarget(o.text);
  return (
    <Pressable
      accessibilityRole="radio" accessibilityLabel={o.text} accessibilityState={{ selected: state !== 'idle', disabled: locked }} disabled={locked}
      onPress={() => { haptic.select(); if (o.speak) void audio.play({ text: o.speak, lang }); onPress(); }}
      style={[{ minHeight: 58, borderRadius: 20, borderWidth: 2, borderBottomWidth: 4, borderColor: border, backgroundColor: bg, paddingHorizontal: 16, paddingVertical: 10, flexDirection: 'row', alignItems: 'center', gap: 8 }, compact && { width: '47%', flexGrow: 1, minHeight: 84 }]}
    >
      <T v={target ? 'target' : 'h3'} center={compact} style={[{ flex: 1 }, target && (o.text.length > 6 ? { fontSize: 20, lineHeight: 30 } : { fontSize: 28, lineHeight: 40 })]}>{o.text}</T>
      {!!o.speak && <AudioButton text={o.speak} lang={lang} size="sm" />}
    </Pressable>
  );
}

function Options({ options, answer, picked, setPicked, locked, lang }: { options: Option[]; answer: number; picked: number | null; setPicked: (n: number) => void; locked: boolean; lang: string }) {
  const compact = options.every((o) => o.text.length <= 4);
  return (
    <View accessibilityRole="radiogroup" style={compact ? { flexDirection: 'row', flexWrap: 'wrap', gap: 12 } : { gap: 12 }}>
      {options.map((o, i) => (
        <OptionTile key={o.text} o={o} lang={lang} locked={locked} compact={compact} onPress={() => setPicked(i)}
          state={locked ? (i === answer ? 'right' : i === picked ? 'wrong' : 'idle') : i === picked ? 'picked' : 'idle'} />
      ))}
    </View>
  );
}

function Check({ disabled, onPress, locked }: { disabled: boolean; onPress: () => void; locked: boolean }) {
  const { t } = useTranslation();
  return locked ? null : <Button title={t('Check')} disabled={disabled} onPress={onPress} silent />;
}

function Mcq({ ex, lang, onDone, locked }: Props<'mcq'>) {
  const { t } = useTranslation();
  const [picked, setPicked] = useState<number | null>(null);
  // Reading questions would be given away by audio, so only speak the target afterwards.
  useEffect(() => { if (locked && ex.target) void audio.play({ text: spoken(ex.ref, ex.target), lang }, { auto: true }); }, [locked, ex.target, ex.ref, lang]);
  return (
    <ExerciseShell title={t(ex.prompt)} footer={<Check locked={locked} disabled={picked === null} onPress={() => onDone({ correct: picked === ex.answer, answer: ex.options[ex.answer].text })} />}>
      {ex.target && (
        <View style={{ alignItems: 'center', gap: 12, paddingVertical: 8 }}>
          {ex.target.length <= 2
            ? <T v="target" center style={{ fontSize: 84, lineHeight: 120 }}>{ex.target}</T>
            : <TappableText text={ex.target} lang={lang} size={34} align="center" hideReading />}
          {(ex.say || locked) && <AudioPair text={ex.say ?? spoken(ex.ref, ex.target)} lang={lang} autoplay={!!ex.say} />}
        </View>
      )}
      <Options options={ex.options} answer={ex.answer} picked={picked} setPicked={setPicked} locked={locked} lang={lang} />
    </ExerciseShell>
  );
}

function Listen({ ex, lang, onDone, locked }: Props<'listen'>) {
  const { t } = useTranslation();
  const [picked, setPicked] = useState<number | null>(null);
  return (
    <ExerciseShell title={t(ex.prompt ?? 'What do you hear?')} footer={<Check locked={locked} disabled={picked === null} onPress={() => onDone({ correct: picked === ex.answer, answer: ex.options[ex.answer].text })} />}>
      <View style={{ alignItems: 'center', gap: 12, paddingVertical: 12 }}>
        <AudioButton text={ex.audio} lang={lang} size="lg" tone="solid" autoplay />
        <AudioButton text={ex.audio} lang={lang} size="sm" slow />
      </View>
      <Options options={ex.options} answer={ex.answer} picked={picked} setPicked={setPicked} locked={locked} lang={lang} />
    </ExerciseShell>
  );
}

const plainLatin = (s: string) => normalize(s.normalize('NFD').replace(/[̀-ͯ]/g, '')).replace(/(.)\1/g, '$1');

function ListenType({ ex, lang, onDone, locked }: Props<'listenType'>) {
  const { t } = useTranslation();
  const { c } = useTheme();
  const face = useTargetFont();
  const [value, setValue] = useState('');
  const check = () => {
    const v = normalize(value);
    const ok = ex.accept.some((a) => normalize(a) === v || plainLatin(toRomaji(a)) === plainLatin(value));
    onDone({ correct: ok, answer: ex.accept.join(' / ') });
  };
  return (
    <ExerciseShell title={t('Type what you hear')} footer={<Check locked={locked} disabled={!value.trim()} onPress={check} />}>
      <View style={{ alignItems: 'center', gap: 12 }}>
        <AudioButton text={ex.audio} lang={lang} size="lg" tone="solid" autoplay />
        <AudioButton text={ex.audio} lang={lang} size="sm" slow />
        {!!ex.hint && <T color="inkSoft">{ex.hint}</T>}
      </View>
      <TextInput
        value={value} onChangeText={setValue} editable={!locked} autoCapitalize="none" autoCorrect={false} spellCheck={false} onSubmitEditing={() => { if (value.trim() && !locked) check(); }}
        accessibilityLabel={t('Type what you hear')} placeholder={lang === 'ja' ? t('Kana or romaji') : t('Type here')} placeholderTextColor={c.inkFaint}
        style={{ minHeight: 64, borderRadius: 20, borderWidth: 2, borderColor: c.lineDeep, backgroundColor: c.surface, color: c.ink, paddingHorizontal: 20, fontSize: 24, fontFamily: face, textAlign: 'center' }}
      />
    </ExerciseShell>
  );
}

function Build({ ex, lang, onDone, locked }: Props<'build'>) {
  const { t } = useTranslation();
  const [chosen, setChosen] = useState<number[]>([]);
  const sentence = ex.answer.join(unspaced(lang) ? '' : ' ');
  const check = () => { onDone({ correct: chosen.map((i) => ex.tiles[i]).join(' ') === ex.answer.join(' '), answer: sentence }); void audio.play({ text: sentence, lang }); };
  return (
    <ExerciseShell title={t('Build the sentence')} center={false} footer={<Check locked={locked} disabled={!chosen.length} onPress={check} />}>
      <T v="h2" color="primaryText">{ex.prompt}</T>
      <SentenceBuilder tiles={ex.tiles} chosen={chosen} onChange={setChosen} onPlace={(text) => void audio.play({ text, lang })} locked={locked} rtl={lang === 'ar'} />
    </ExerciseShell>
  );
}

function Fill({ ex, lang, onDone, locked }: Props<'fill'>) {
  const { t } = useTranslation();
  const { c } = useTheme();
  const [picked, setPicked] = useState<number | null>(null);
  const answer = ex.before + ex.options[ex.answer] + ex.after;
  return (
    <ExerciseShell title={t('Fill in the blank')} footer={<Check locked={locked} disabled={picked === null} onPress={() => { onDone({ correct: picked === ex.answer, answer }); void audio.play({ text: answer, lang }); }} />}>
      <View style={{ flexDirection: lang === 'ar' ? 'row-reverse' : 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', rowGap: 8 }}>
        <TappableText text={ex.before} lang={lang} size={30} hideReading />
        <View style={{ minWidth: 76, minHeight: 50, marginHorizontal: 6, paddingHorizontal: 8, borderBottomWidth: 4, borderColor: c.primary, alignItems: 'center', justifyContent: 'center' }}>
          <T v="target" style={{ color: c.primaryText }}>{picked === null ? ' ' : ex.options[picked]}</T>
        </View>
        <TappableText text={ex.after} lang={lang} size={30} hideReading />
      </View>
      <T color="inkSoft" center>{ex.translation}</T>
      <Options options={ex.options.map((text) => ({ text, speak: text }))} answer={ex.answer} picked={picked} setPicked={setPicked} locked={locked} lang={lang} />
    </ExerciseShell>
  );
}

function Match({ ex, lang, onDone, locked }: Props<'match'>) {
  const { t } = useTranslation();
  const { c } = useTheme();
  const [right] = useState(() => shuffle(ex.pairs.map((p) => p.right)));
  const [sel, setSel] = useState<{ l?: string; r?: string }>({});
  const [done, setDone] = useState<string[]>([]);
  const [misses, setMisses] = useState(0);
  const pick = (side: 'l' | 'r', value: string) => {
    haptic.select();
    if (side === 'l') void audio.play({ text: value, lang });
    const next = { ...sel, [side]: value };
    if (!next.l || !next.r) return setSel(next);
    setSel({});
    if (ex.pairs.some((p) => p.left === next.l && p.right === next.r)) {
      sfx('tap');
      const all = [...done, next.l];
      setDone(all);
      if (all.length === ex.pairs.length) onDone({ correct: misses < 2 });
    } else { haptic.error(); setMisses(misses + 1); }
  };
  const tile = (side: 'l' | 'r', value: string) => {
    const matched = done.some((d) => d === value || ex.pairs.find((p) => p.left === d)?.right === value);
    const on = sel[side] === value;
    return (
      <Pressable key={value} accessibilityRole="button" accessibilityLabel={value} accessibilityState={{ selected: on, disabled: matched }} disabled={matched || locked} onPress={() => pick(side, value)}
        style={{ minHeight: 64, borderRadius: 18, borderWidth: 2, borderBottomWidth: 4, padding: 8, alignItems: 'center', justifyContent: 'center', borderColor: matched ? c.successDeep : on ? c.primary : c.line, backgroundColor: matched ? c.successSoft : on ? c.primarySoft : c.surface, opacity: matched ? 0.55 : 1 }}>
        <T v={side === 'l' ? 'target' : 'h3'} center style={side === 'l' ? { fontSize: value.length > 5 ? 17 : 26, lineHeight: value.length > 5 ? 26 : 38 } : undefined}>{value}</T>
      </Pressable>
    );
  };
  return (
    <ExerciseShell title={t('Match the pairs')}>
      <Shake trigger={misses}>
        <View style={{ flexDirection: 'row', gap: 14 }}>
          <View style={{ flex: 1, gap: 12 }}>{ex.pairs.map((p) => tile('l', p.left))}</View>
          <View style={{ flex: 1, gap: 12 }}>{right.map((r) => tile('r', r))}</View>
        </View>
      </Shake>
    </ExerciseShell>
  );
}

/** Card that turns over. Also used by the review screen. */
export function FlipCard({ flipped, onFlip, front, back }: { flipped: boolean; onFlip: () => void; front: ReactNode; back: ReactNode }) {
  const { c } = useTheme();
  const { t } = useTranslation();
  const reduced = useReducedMotion();
  const p = useSharedValue(0);
  useEffect(() => { p.value = reduced ? (flipped ? 1 : 0) : withSpring(flipped ? 1 : 0, { damping: 16, stiffness: 140 }); }, [flipped, reduced, p]);
  const a = useAnimatedStyle(() => ({ transform: [{ perspective: 1200 }, { rotateY: `${interpolate(p.value, [0, 1], [0, 180])}deg` }], opacity: p.value < 0.5 ? 1 : 0 }));
  const b = useAnimatedStyle(() => ({ transform: [{ perspective: 1200 }, { rotateY: `${interpolate(p.value, [0, 1], [180, 360])}deg` }], opacity: p.value < 0.5 ? 0 : 1 }));
  const face = { position: 'absolute', inset: 0, borderRadius: radius.lg + 4, borderWidth: 2, borderBottomWidth: 6, borderColor: c.line, backgroundColor: c.surface, alignItems: 'center', justifyContent: 'center', padding: 24, gap: 14, backfaceVisibility: 'hidden' } as const;
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={flipped ? t('Show front') : t('Show answer')} onPress={() => { haptic.tap(); onFlip(); }} style={{ height: 340 }}>
      <Animated.View style={[face, a]} pointerEvents={flipped ? 'none' : 'auto'} aria-hidden={flipped}>{front}</Animated.View>
      <Animated.View style={[face, b]} pointerEvents={flipped ? 'auto' : 'none'} aria-hidden={!flipped}>{back}</Animated.View>
    </Pressable>
  );
}

function Flash({ ex, lang, onDone }: Props<'flash'>) {
  const { t } = useTranslation();
  const [flipped, setFlipped] = useState(false);
  return (
    <ExerciseShell title={t('New word')} footer={flipped ? <Button title={t('Got it')} onPress={() => onDone(PASSIVE_DONE)} /> : <Button title={t('Show meaning')} kind="secondary" onPress={() => setFlipped(true)} />}>
      <FlipCard flipped={flipped} onFlip={() => setFlipped(!flipped)}
        front={<><TappableText text={ex.front} lang={lang} size={ex.front.length > 6 ? 30 : 44} align="center" hideReading /><AudioPair text={ex.front} lang={lang} autoplay /><T v="small" color="inkFaint">{t('Tap to flip')}</T></>}
        back={<><T v="title" center>{ex.back}</T>{!!ex.reading && (lang === 'ja' || ex.reading !== ex.front) && <T color="inkSoft" center>{ex.reading}{lang === 'ja' ? ` · ${toRomaji(ex.reading)}` : ''}</T>}<AudioPair text={ex.front} lang={lang} /></>}
      />
    </ExerciseShell>
  );
}

/** Mic, score and playback of the learner's own take. */
function SpeakPanel({ text, reading, lang, onScore }: { text: string; reading: string; lang: string; onScore: (n: number) => void }) {
  const { t } = useTranslation();
  const { c } = useTheme();
  const [score, setScore] = useState<number | null>(null);
  const speech = useSpeech(lang, (heard) => { const s = pronunciationScore(heard, [text, reading]); setScore(s); onScore(s); });
  const listening = speech.status === 'listening';
  return (
    <View style={{ alignItems: 'center', gap: 10 }}>
      <Button kind={listening ? 'accent' : 'primary'} icon={listening ? 'stop' : 'mic'} title={listening ? t('Listening… tap to stop') : score === null ? t('Tap and speak') : t('Try again')} onPress={() => (listening ? speech.stop() : void speech.start())} silent style={{ minWidth: 240 }} />
      {!!speech.transcript && <T color="inkSoft" center>{t('I heard')}: {speech.transcript}</T>}
      {!!speech.error && <T color="dangerText" center>{t(speech.error)}</T>}
      {score !== null && !listening && <T v="h2" style={{ color: score >= PASS_SCORE ? c.successText : c.warningText }}>{score}%</T>}
      {speech.recording && !listening && (
        <Row>
          <Button small kind="secondary" icon="play" title={t('You')} onPress={() => void audio.playFile(speech.recording!)} />
          <Button small kind="secondary" icon="volume-high" title={t('Model')} onPress={() => void audio.play({ text, lang })} />
        </Row>
      )}
    </View>
  );
}

function Speak({ ex, lang, onDone, locked }: Props<'speak'>) {
  const { t } = useTranslation();
  const isPlus = useFullAccess();
  const scored = speechAvailable && isPlus;
  const [score, setScore] = useState<number | null>(null);
  const finish = () => (score === null ? onDone(PASSIVE_DONE) : onDone({ correct: score >= PASS_SCORE, answer: ex.text }));
  return (
    <ExerciseShell title={t('Say it out loud')} footer={locked ? null : <Button title={score !== null ? t('Check') : scored ? t('Can\'t speak now') : t('I said it')} kind={score === null && scored ? 'ghost' : 'primary'} onPress={finish} />}>
      <View style={{ alignItems: 'center', gap: 14 }}>
        <TappableText text={ex.text} lang={lang} size={34} align="center" />
        {ex.reading !== ex.text && <T color="inkSoft" center>{ex.reading}</T>}
        <Translation text={ex.translation} />
        <AudioPair text={ex.text} lang={lang} autoplay />
      </View>
      {scored ? <SpeakPanel text={ex.text} reading={ex.reading} lang={lang} onScore={setScore} />
        : <T color="inkSoft" center>{!speechAvailable ? t('Listen, then repeat aloud. Scoring needs the installed app with speech recognition.') : t('Listen, then repeat aloud. Pronunciation scoring is part of Linglo Plus.')}</T>}
    </ExerciseShell>
  );
}

function DialogueView({ ex, lang, onDone }: Props<'dialogue'>) {
  const { t } = useTranslation();
  const { c } = useTheme();
  const native = useSettings((s) => s.nativeLang);
  const isPlus = useFullAccess();
  const d = getDialogue(ex.dialogueId)!;
  const [n, setN] = useState(1);
  const [spoken, setSpoken] = useState<number[]>([]);
  const last = n >= d.lines.length;
  const waiting = d.lines[n - 1].yourTurn && !spoken.includes(n - 1);
  return (
    <ExerciseShell title={pickL10n(d.title, native)} center={false}
      footer={<Button title={waiting ? t('I said it') : last ? t('Continue') : t('Next line')} onPress={() => { if (waiting) { setSpoken([...spoken, n - 1]); const s = getSentence(d.lines[n - 1].sentence)!; void audio.play({ text: plain(s.jp), lang }); } else if (last) onDone(PASSIVE_DONE); else setN(n + 1); }} />}>
      <T color="inkSoft">{pickL10n(d.scene, native)}</T>
      {d.lines.slice(0, n).map((line, i) => {
        const s = getSentence(line.sentence)!;
        const mine = !!line.yourTurn;
        const hidden = mine && !spoken.includes(i);
        return (
          <Animated.View key={i} entering={FadeInDown.springify().damping(18)} style={{ alignSelf: mine ? 'flex-end' : 'flex-start', maxWidth: '88%', gap: 4 }}>
            <T v="label" color="inkSoft" style={{ textAlign: mine ? 'right' : 'left' }}>{mine ? t('Your turn') : t(line.speaker)}</T>
            <View style={{ backgroundColor: mine ? c.primarySoft : c.surface, borderRadius: 22, borderBottomRightRadius: mine ? 6 : 22, borderBottomLeftRadius: mine ? 22 : 6, padding: 14, gap: 6, borderWidth: 1, borderColor: c.line }}>
              {hidden ? <><T v="h3">{t('Say')}: {pickL10n(s.translations, native)}</T>{speechAvailable && isPlus && <SpeakPanel text={plain(s.jp)} reading={readingOf(s.jp)} lang={lang} onScore={() => {}} />}</>
                : <><TappableText annotated={s.jp} lang={lang} size={22} /><Translation text={pickL10n(s.translations, native)} /><AudioPair text={plain(s.jp)} lang={lang} size="sm" autoplay={!mine && i === n - 1} /></>}
            </View>
          </Animated.View>
        );
      })}
    </ExerciseShell>
  );
}

function Kanji({ ex, lang, onDone }: Props<'kanji'>) {
  const { t } = useTranslation();
  const { c } = useTheme();
  const native = useSettings((s) => s.nativeLang);
  const [run, setRun] = useState(0);
  const [draw, setDraw] = useState(false);
  const k = getKanji(ex.kanjiId)!;
  return (
    <ExerciseShell title={t('New kanji')} center={false} footer={<Button title={t('Continue')} onPress={() => onDone(PASSIVE_DONE)} />}>
      <View style={{ alignItems: 'center', gap: 10 }}>
        {draw ? <DrawPad key={`d${run}`} glyphs={k.glyphs} size={220} onComplete={() => {}} /> : <StrokeAnimation glyphs={k.glyphs} size={190} run={run} />}
        <Wrap style={{ justifyContent: 'center' }}>
          <Button small kind="secondary" icon="refresh" title={t('Replay')} onPress={() => setRun(run + 1)} />
          <Button small kind="secondary" icon={draw ? 'eye-outline' : 'pencil'} title={draw ? t('Watch') : t('Draw it')} onPress={() => setDraw(!draw)} />
        </Wrap>
        <T v="title" center>{pickL10n(k.meaning, native)}</T>
      </View>
      <View style={{ flexDirection: 'row', gap: 12 }}>
        {([['On', k.on], ['Kun', k.kun]] as const).map(([label, v]) => (
          <View key={label} style={{ flex: 1, backgroundColor: c.surface, borderRadius: 18, padding: 14, alignItems: 'center', gap: 4 }}>
            <T v="label" color="inkSoft">{label === 'On' ? t('On reading') : t('Kun reading')}</T><T v="target" style={{ fontSize: 22, lineHeight: 34 }}>{v}</T>
            <AudioButton size="sm" text={v.replace(/[()]/g, '')} lang={lang} />
          </View>
        ))}
      </View>
      {k.compounds.map((w) => (
        <Row key={w.text} style={{ backgroundColor: c.surface, borderRadius: 18, padding: 14 }}>
          <View style={{ flex: 1 }}><TappableText annotated={`${w.text}[${w.reading}]`} lang={lang} size={26} /><T color="inkSoft">{w.en}</T></View>
          <AudioButton text={w.text} lang={lang} />
        </Row>
      ))}
    </ExerciseShell>
  );
}

function useCanvasSize() {
  const { width, height } = useWindowDimensions();
  return Math.min(300, width - 64, height - 420 > 200 ? height - 420 : 260);
}

function Trace({ ex, lang, onDone, locked }: Props<'trace'>) {
  const { t } = useTranslation();
  const size = useCanvasSize();
  const ch = getChar(ex.charId)!;
  const [finished, setFinished] = useState(false);
  const total = ch.glyphs.reduce((n, g) => n + g.strokes.length, 0);
  return (
    <ExerciseShell title={ex.blind ? t('Write "{{romaji}}" from memory', { romaji: ch.romaji }) : t('Trace {{char}}', { char: ch.text })}
      footer={locked ? null : finished ? <Button title={t('Continue')} onPress={() => onDone(PASSIVE_DONE)} /> : <Button title={ex.blind ? t('I don\'t remember') : t('Skip')} kind="ghost" onPress={() => onDone(ex.blind ? { correct: false, answer: ch.text } : PASSIVE_DONE)} />}>
      <View style={{ alignItems: 'center', gap: 16 }}>
        <AudioButton text={ch.say ?? ch.text} lang={lang} audio_normal={ch.audio_normal} autoplay />
        <DrawPad glyphs={ch.glyphs} size={size} blind={ex.blind} onComplete={(misses) => { if (ex.blind) onDone({ correct: misses <= Math.ceil(total / 2), answer: ch.text }); else { sfx('correct'); setFinished(true); } }} />
      </View>
    </ExerciseShell>
  );
}

function ShowChar({ ex, lang, onDone }: Props<'showChar'>) {
  const { t } = useTranslation();
  const native = useSettings((s) => s.nativeLang);
  const ch = getChar(ex.charId)!;
  const [run, setRun] = useState(0);
  return (
    <ExerciseShell title={t('New character')} footer={<Button title={t('Continue')} onPress={() => onDone(PASSIVE_DONE)} />}>
      <View style={{ alignItems: 'center', gap: 14 }}>
        {ch.glyphs.length > 0 ? <Pressable accessibilityRole="button" accessibilityLabel={t('Replay')} onPress={() => setRun(run + 1)}><StrokeAnimation glyphs={ch.glyphs} size={200} run={run} /></Pressable>
          : <T v="target" style={{ fontSize: 110, lineHeight: 180 }} maxFontSizeMultiplier={1}>{ch.text}</T>}
        <T v="title">{ch.romaji}</T>
        <AudioPair text={ch.say ?? ch.text} lang={lang} audio_normal={ch.audio_normal} audio_slow={ch.audio_slow} autoplay />
        <T color="inkSoft" center style={{ maxWidth: 320 }}>{pickL10n(ch.mnemonic, native)}</T>
        {ch.examples[0] && <Row><TappableText text={ch.examples[0].text} lang={lang} size={24} /><T color="inkSoft">{pickL10n(ch.examples[0].en, native)}</T><AudioButton size="sm" text={ch.examples[0].text} lang={lang} /></Row>}
      </View>
    </ExerciseShell>
  );
}

/** A short tip with examples, from an AI-written lesson. */
function Note({ ex, lang, onDone }: Props<'note'>) {
  const { t } = useTranslation();
  return (
    <ExerciseShell title={t('Good to know')} footer={<Button title={t('Continue')} onPress={() => onDone(PASSIVE_DONE)} />}>
      <T v="h2">{ex.title}</T>
      <T>{ex.text}</T>
      {ex.examples.map((x) => <Row key={x.text}><View style={{ flex: 1 }}><TappableText text={x.text} lang={lang} size={24} /><T v="small" color="inkSoft">{x.translation}</T></View><AudioButton size="sm" text={x.text} lang={lang} /></Row>)}
    </ExerciseShell>
  );
}

function Explain({ ex, lang, onDone }: Props<'explain'>) {
  const { t } = useTranslation();
  const { c } = useTheme();
  const native = useSettings((s) => s.nativeLang);
  const g = getGrammar(ex.grammarId)!;
  const base = pickL10n(g.explanation, native);
  const loc = useQuery({ queryKey: ['l10n', native, base], queryFn: () => localize(base, native), initialData: base, retry: false, staleTime: 0 });
  return (
    <ExerciseShell title={t('Grammar')} center={false} footer={<Button title={t('Start practice')} onPress={() => onDone(PASSIVE_DONE)} />}>
      <View style={{ backgroundColor: c.primarySoft, borderRadius: radius.lg, padding: 20, gap: 8 }}>
        <T v="target" style={{ fontSize: 30 }}>{g.title}</T>
        <T v="h3" color="primaryText">{pickL10n(g.meaning, native)}</T>
        <T>{loc.data}</T>
      </View>
      {g.examples.map((id) => <SentenceRow key={id} id={id} lang={lang} />)}
    </ExerciseShell>
  );
}

/** Meaning of a target-language answer, for the feedback sheet. */
export const gloss = (answer: string | undefined, lang: string) => (answer ? meaningOf(answer, lang) : undefined);
function meaningOf(text: string, lang: string) {
  const d = lookup(text, lang);
  return d && (d.l10n ? pickL10n(d.l10n, useSettings.getState().nativeLang) : d.meaning);
}
