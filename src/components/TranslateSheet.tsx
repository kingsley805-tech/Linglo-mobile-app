import { BottomSheetBackdrop, BottomSheetModal, BottomSheetScrollView } from '@gorhom/bottom-sheet';
import { useQuery } from '@tanstack/react-query';
import * as Clipboard from 'expo-clipboard';
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Pressable, View } from 'react-native';
import { toRomaji } from '@/lib/kana';
import { ai, aiErrorMessage } from '@/services/ai';
import { audio } from '@/services/audio';
import { haptic } from '@/services/haptics';
import { translate } from '@/services/translate';
import { useSettings } from '@/stores/settings';
import { useSrs, wordId } from '@/stores/srs';
import { useTranslateSheet, useTutorDraft, type TranslateRequest } from '@/stores/ui';
import { space, useTheme } from '@/theme';
import { AudioPair, AudioButton } from './AudioButton';
import { Button } from './Button';
import { T } from './T';
import { useSheet } from './useSheet';
import { Notice, Row, Skeleton, Wrap, useDebounced } from './ui';

/** Mounted once at the root; opened from anywhere through useTranslateSheet. */
export function TranslateSheet() {
  const { c } = useTheme();
  const { request, close } = useTranslateSheet();
  const { ref, onDismiss } = useSheet(request, close);
  return (
    <BottomSheetModal
      ref={ref} snapPoints={['52%', '88%']} enableDynamicSizing={false} onDismiss={onDismiss}
      backdropComponent={(p) => <BottomSheetBackdrop {...p} appearsOnIndex={0} disappearsOnIndex={-1} opacity={0.35} />}
      backgroundStyle={{ backgroundColor: c.surface, borderRadius: 28 }} handleIndicatorStyle={{ backgroundColor: c.lineDeep, width: 44 }}
    >
      <BottomSheetScrollView contentContainerStyle={{ padding: space.xl, paddingTop: 8, paddingBottom: 48, gap: space.lg }}>
        {request && <Body key={request.text + request.sourceId} request={request} close={close} />}
      </BottomSheetScrollView>
    </BottomSheetModal>
  );
}

function Body({ request, close }: { request: TranslateRequest; close: () => void }) {
  const { t } = useTranslation();
  const { c } = useTheme();
  const router = useRouter();
  const { nativeLang, level, hideTranslations, showRomaji, autoplay } = useSettings();
  const { words, saveWord, removeWord } = useSrs();
  const setDraft = useTutorDraft((s) => s.setDraft);
  const [whole, setWhole] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [copied, setCopied] = useState(false);
  const [explain, setExplain] = useState(false);
  const text = whole ? request.sentence : request.text;
  const { lang } = request;

  const query = useDebounced(text, 120);
  const tr = useQuery({ queryKey: ['translate', lang, nativeLang, query], queryFn: () => translate(query, request.sentence, lang, nativeLang), retry: false, staleTime: Infinity });
  const ex = useQuery({ queryKey: ['explain', lang, nativeLang, query], queryFn: () => ai.explain(query, request.sentence, { targetLang: lang, nativeLang, level }), enabled: explain, retry: false, staleTime: Infinity });

  useEffect(() => { if (autoplay) void audio.play({ text, lang }, { auto: true }); }, [text, lang, autoplay]);

  const r = tr.data;
  const reading = r?.reading || (!whole && request.reading) || '';
  const id = wordId(lang, text);
  const saved = !!words[id];
  const isWord = text.length <= 8 && !/[。、！？\s]/.test(text + reading); // plain kana-to-romaji would misread particles in a sentence
  const hidden = hideTranslations && !revealed;

  return (
    <>
      <Row style={{ alignItems: 'flex-start' }}>
        <View style={{ flex: 1 }}>
          {!!reading && reading.trim() !== text && <T color="inkSoft" selectable>{reading}</T>}
          <T v="target" selectable style={{ fontSize: text.length > 8 ? 26 : 34, lineHeight: text.length > 8 ? 40 : 50 }}>{text}</T>
          {showRomaji && lang === 'ja' && !!reading && isWord && <T v="small" color="inkSoft">{toRomaji(reading)}</T>}
        </View>
        <AudioPair text={text} lang={lang} />
      </Row>

      {tr.isPending || query !== text ? <View style={{ gap: 10 }}><Skeleton height={26} width="70%" /><Skeleton width="40%" /><Skeleton width="90%" /></View>
        : tr.isError ? <Notice icon="📡" title={t('No translation yet')} body={t(aiErrorMessage(tr.error))} action={t('Try again')} onAction={() => void tr.refetch()} />
        : r && (hidden ? <Button title={t('Show translation')} kind="secondary" icon="eye-outline" onPress={() => setRevealed(true)} /> : (
          <View style={{ gap: 12 }}>
            <View>
              <T v="h2" selectable>{r.translation}</T>
              {!!r.pos && <T v="small" color="inkSoft">{t(r.pos)}</T>}
            </View>
            {r.meanings.length > 0 && <View>{r.meanings.map((m, i) => <T key={m} color="inkSoft">{i + 1}. {m}</T>)}</View>}
            {r.examples.slice(0, 2).map((e) => (
              <Row key={e.text} style={{ backgroundColor: c.background, borderRadius: 18, padding: 14 }}>
                <View style={{ flex: 1 }}><T v="target" style={{ fontSize: 20, lineHeight: 30 }}>{e.text}</T><T v="small" color="inkSoft">{e.translation}</T></View>
                <AudioButton size="sm" text={e.text} lang={lang} />
              </Row>
            ))}
          </View>
        ))}

      <Wrap>
        <Button small kind={saved ? 'success' : 'primary'} icon={saved ? 'star' : 'star-outline'} title={saved ? t('Saved') : t('Save')} disabled={!r && !saved}
          onPress={() => { if (saved) removeWord(id); else if (r) { saveWord({ lang, text, reading, translation: r.translation }); haptic.success(); } }} />
        <Button small kind="secondary" icon={copied ? 'checkmark' : 'copy-outline'} title={copied ? t('Copied') : t('Copy')} onPress={() => { void Clipboard.setStringAsync(text); setCopied(true); }} />
        {request.sentence !== request.text && <Button small kind="secondary" icon="swap-horizontal" title={whole ? t('Just this') : t('Full sentence')} onPress={() => setWhole(!whole)} />}
        <Button small kind="secondary" icon="chatbubble-ellipses-outline" title={t('Ask tutor')} onPress={() => { setDraft(`${t('Explain this')}: ${text}`); close(); router.navigate('/tutor'); }} />
      </Wrap>

      <View style={{ borderTopWidth: 1, borderColor: c.line, paddingTop: 12, gap: 8 }}>
        <Pressable accessibilityRole="button" accessibilityState={{ expanded: explain }} onPress={() => setExplain(!explain)} style={{ minHeight: 44, justifyContent: 'center' }}>
          <T v="h3" color="primaryText">{explain ? t('Hide explanation') : t('Explain the grammar')}</T>
        </Pressable>
        {explain && (ex.isPending ? <Skeleton height={60} /> : ex.isError ? <T color="inkSoft">{t(aiErrorMessage(ex.error))}</T> : <T selectable>{ex.data?.text}</T>)}
      </View>
    </>
  );
}
