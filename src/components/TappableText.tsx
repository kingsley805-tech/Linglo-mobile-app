/* eslint-disable react-hooks/refs -- gesture callbacks run on touch, not during render */
import { useId, useMemo, useRef, useState } from 'react';
import { Pressable, View, type LayoutRectangle } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { lexicon, lookup } from '@/data';
import { tokenRomaji } from '@/lib/kana';
import { parseAnnotated, tokenize, type Token } from '@/lib/tokenizer';
import { haptic } from '@/services/haptics';
import { useSettings } from '@/stores/settings';
import { useTranslateSheet } from '@/stores/ui';
import { useTheme } from '@/theme';
import { T } from './T';

interface Props {
  /** Plain text (tokenized automatically) … */
  text?: string;
  /** … or an authored sentence with readings: "私[わたし] は 学生[がくせい] です 。" */
  annotated?: string;
  lang: string;
  size?: number;
  color?: string;
  align?: 'left' | 'center';
  /** Text mixes the target language with explanations (tutor messages): only target-script words are tappable and large. */
  mixed?: boolean;
  hideReading?: boolean;
}
/** Target-language scripts that stand out from a Latin-script explanation. */
const OWN: Record<string, RegExp> = { ja: /[ぁ-ゖァ-ヶー㐀-鿿々]/, zh: /[㐀-鿿]/, ko: /[가-힣ㄱ-ㅎㅏ-ㅣ]/, ar: /[\u0600-\u06ff]/ };

/**
 * Text whose words can be tapped, or long-pressed and dragged across, to translate.
 * Each word is its own view so it can carry a reading above and romaji below.
 */
export function TappableText({ text, annotated, lang, size = 26, color, align = 'left', mixed, hideReading }: Props) {
  const { c } = useTheme();
  const id = useId();
  const showReading = useSettings((s) => s.showReading) && !hideReading;
  const showRomaji = useSettings((s) => s.showRomaji) && !hideReading && !mixed;
  const open = useTranslateSheet((s) => s.open);
  const sheetMine = useTranslateSheet((s) => s.request?.sourceId === id);
  const [sel, setSel] = useState<[number, number] | null>(null);
  const rects = useRef<Record<number, LayoutRectangle>>({});
  const anchor = useRef<number | null>(null);
  const live = useRef<[number, number] | null>(null);
  /** Letting go after a drag also counts as a tap on the word where it began, so that tap is ignored. */
  const dragged = useRef(false);

  const tokens = useMemo<Token[]>(() => (annotated ? parseAnnotated(annotated) : tokenize(text ?? '', lang, lexicon(lang))), [annotated, text, lang]);
  const full = tokens.map((t) => t.text).join('');
  const tappable = (t: Token) => t.isWord && (!mixed || !OWN[lang] || OWN[lang].test(t.text));

  // Clear the highlight when the translate sheet for this text closes.
  const [wasMine, setWasMine] = useState(sheetMine);
  if (sheetMine !== wasMine) { setWasMine(sheetMine); if (!sheetMine) setSel(null); }

  const openRange = (a: number, b: number) => {
    const part = tokens.slice(Math.min(a, b), Math.max(a, b) + 1);
    const selected = part.map((t) => t.text).join('').trim();
    if (!selected) return;
    setSel([Math.min(a, b), Math.max(a, b)]);
    open({ text: selected, sentence: mixed ? lineAround(full, selected) : full, lang, reading: part.map((t) => t.reading ?? t.text).join(''), sourceId: id });
  };
  /** Index of the token under (or nearest to) a point, preferring the same line. */
  const hit = (x: number, y: number) => {
    let best = -1;
    let bestD = Infinity;
    for (const [k, r] of Object.entries(rects.current)) {
      const dx = Math.max(r.x - x, 0, x - r.x - r.width);
      const dy = Math.max(r.y - y, 0, y - r.y - r.height);
      const d = dx + dy * 4;
      if (d < bestD) [best, bestD] = [Number(k), d];
    }
    return best;
  };
  const extend = (x: number, y: number) => {
    const i = hit(x, y);
    if (i < 0) return;
    if (anchor.current === null) { anchor.current = i; haptic.select(); }
    const next: [number, number] = [Math.min(anchor.current, i), Math.max(anchor.current, i)];
    if (live.current?.[0] !== next[0] || live.current[1] !== next[1]) { live.current = next; setSel(next); }
  };
  // Long-press first, so scrolling past text never starts a selection.
  const drag = Gesture.Pan().runOnJS(true).activateAfterLongPress(280)
    .onStart((e) => { dragged.current = true; extend(e.x, e.y); })
    .onUpdate((e) => extend(e.x, e.y))
    .onEnd(() => { if (live.current) openRange(...live.current); })
    .onFinalize(() => { anchor.current = null; live.current = null; });

  return (
    <GestureDetector gesture={drag}>
      <View accessibilityHint="Tap a word to translate it. Long press and drag to select more." style={{ flexDirection: lang === 'ar' && !mixed ? 'row-reverse' : 'row', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: align === 'center' ? 'center' : 'flex-start' }}>
        {tokens.map((t, i) => {
          if (t.text.includes('\n')) return <View key={i} style={{ width: '100%', height: 4 }} />;
          if (isTail(tokens, i)) return null;
          const tail = isTail(tokens, i + 1) ? tokens[i + 1].text : ''; // keeps 。 from wrapping onto its own line
          const on = tappable(t);
          const selected = sel && i >= sel[0] && i <= sel[1];
          const reading = t.reading ?? (on && (lang === 'ja' ? /[㐀-鿿]/.test(t.text) : !!OWN[lang]) ? lookup(t.text, lang)?.reading : undefined);
          const big = !mixed || (on && !!OWN[lang]);
          const fs = big ? size : 15;
          const body = (
            <>
              {showReading && !!OWN[lang] && big && !mixed && <T v="small" color="inkSoft" center style={{ ...(selected && { color: c.onPrimary }), fontSize: Math.max(11, size * 0.42), lineHeight: Math.max(15, size * 0.58) }}>{reading && reading !== t.text ? reading : ' '}</T>}
              <T v={big ? 'target' : 'body'} style={[{ fontSize: fs, lineHeight: fs * 1.5, color: selected ? c.onPrimary : color ?? c.ink }]}>{t.text}{tail}</T>
              {showRomaji && lang === 'ja' && <T v="small" color="inkFaint" center style={{ ...(selected && { color: c.onPrimary }), fontSize: Math.max(11, size * 0.4), lineHeight: Math.max(15, size * 0.55) }}>{t.isWord && (reading || !/[㐀-鿿]/.test(t.text)) ? tokenRomaji(t.text, reading) : ' '}</T>}
            </>
          );
          const layout = (e: { nativeEvent: { layout: LayoutRectangle } }) => { rects.current[i] = e.nativeEvent.layout; };
          if (!on) return <View key={i} onLayout={layout}>{body}</View>;
          return (
            <Pressable
              key={i} onLayout={layout} onPressIn={() => { dragged.current = false; }} onPress={() => { if (dragged.current) return; haptic.select(); openRange(i, i); }}
              accessibilityRole="button" accessibilityLabel={t.text} accessibilityHint="Shows the translation" hitSlop={{ top: 8, bottom: 8 }}
              style={{ backgroundColor: selected ? c.primary : 'transparent', borderRadius: 8, paddingHorizontal: big && !mixed ? 3 : 1 }}
            >
              {body}
            </Pressable>
          );
        })}
      </View>
    </GestureDetector>
  );
}

/** Punctuation that should stay attached to the word before it. */
const isTail = (tokens: Token[], i: number) => i > 0 && tokens[i - 1].isWord && /^[。、！？，!?.,…」』）)؟،]+$/.test(tokens[i]?.text ?? '');

/** The sentence or line of a longer message that contains `part`. */
function lineAround(full: string, part: string) {
  return full.split(/\n|(?<=[。！？])/).find((l) => l.includes(part))?.trim() ?? part;
}
