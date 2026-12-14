/* eslint-disable react-hooks/refs -- gesture callbacks run on touch, not during render */
import { useRef, useState, type ComponentRef, type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { Pressable, View, type LayoutRectangle } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, { FadeInDown, LinearTransition, useAnimatedStyle, useSharedValue } from 'react-native-reanimated';
import { dropIndex } from '@/lib/drop';
import { haptic } from '@/services/haptics';
import { radius, useTheme } from '@/theme';
import { T } from './T';
import { Wrap } from './ui';

interface Props {
  tiles: string[];
  /** Indexes into `tiles`, in the order the learner has placed them. */
  chosen: number[];
  onChange: (chosen: number[]) => void;
  /** A tile was just placed. */
  onPlace: (tile: string) => void;
  locked: boolean;
  /** Right-to-left language: tiles read from the right. */
  rtl?: boolean;
}

/** Word tiles that can be tapped into place or dragged to any position. Dragging one out of the box puts it back. */
export function SentenceBuilder({ tiles, chosen, onChange, onPlace, locked, rtl }: Props) {
  const { t } = useTranslation();
  const { c } = useTheme();
  const [dragging, setDragging] = useState<'box' | 'bank' | null>(null);
  const box = useRef<ComponentRef<typeof View>>(null);
  const views = useRef(new Map<number, ComponentRef<typeof View>>());
  const rects = useRef(new Map<number, LayoutRectangle>());
  const boxRect = useRef<LayoutRectangle | null>(null);

  const place = (i: number, at: number) => {
    const rest = chosen.filter((x) => x !== i);
    onChange([...rest.slice(0, at), i, ...rest.slice(at)]);
    haptic.select();
    if (!chosen.includes(i)) onPlace(tiles[i]);
  };
  const remove = (i: number) => { haptic.select(); onChange(chosen.filter((x) => x !== i)); };

  const start = (from: 'box' | 'bank') => {
    setDragging(from);
    haptic.select();
    boxRect.current = null;
    rects.current.clear();
    box.current?.measureInWindow((x, y, width, height) => { boxRect.current = { x, y, width, height }; });
    for (const [i, v] of views.current) v.measureInWindow((x, y, width, height) => rects.current.set(i, { x, y, width, height }));
  };
  const drop = (i: number, x: number, y: number) => {
    setDragging(null);
    const b = boxRect.current;
    if (!b) return;
    if (y >= b.y - 24 && y <= b.y + b.height + 12) place(i, dropIndex(chosen.filter((k) => k !== i).flatMap((k) => rects.current.get(k) ?? []), x, y, rtl));
    else if (chosen.includes(i)) remove(i);
  };

  return (
    <>
      <View ref={box} collapsable={false} accessibilityLabel={t('Your sentence')} style={{ minHeight: 130, borderRadius: radius.lg, borderWidth: 2, borderStyle: 'dashed', borderColor: dragging ? c.primary : c.lineDeep, padding: 12, zIndex: dragging === 'box' ? 2 : 0 }}>
        <Wrap style={rtl && { flexDirection: 'row-reverse' }}>
          {chosen.map((i) => (
            <Animated.View key={i} layout={LinearTransition.springify().damping(18)} entering={FadeInDown.duration(160)}>
              <View ref={(v) => { if (v) views.current.set(i, v); else views.current.delete(i); }} collapsable={false}>
                <Draggable disabled={locked} onStart={() => start('box')} onDrop={(x, y) => drop(i, x, y)} onCancel={() => setDragging(null)} onTap={() => remove(i)} label={tiles[i]}><Face text={tiles[i]} /></Draggable>
              </View>
            </Animated.View>
          ))}
        </Wrap>
      </View>
      <Wrap style={{ justifyContent: 'center', flexDirection: rtl ? 'row-reverse' : 'row', zIndex: dragging === 'bank' ? 2 : 1 }}>
        {tiles.map((text, i) => chosen.includes(i)
          ? <View key={i} aria-hidden><Face text={text} ghost /></View>
          : <Draggable key={i} disabled={locked} onStart={() => start('bank')} onDrop={(x, y) => drop(i, x, y)} onCancel={() => setDragging(null)} onTap={() => place(i, chosen.length)} label={text}><Face text={text} /></Draggable>)}
      </Wrap>
    </>
  );
}

function Draggable({ children, label, disabled, onStart, onDrop, onCancel, onTap }: { children: ReactNode; label: string; disabled: boolean; onStart: () => void; onDrop: (x: number, y: number) => void; onCancel: () => void; onTap: () => void }) {
  const x = useSharedValue(0);
  const y = useSharedValue(0);
  const up = useSharedValue(0);
  /** Letting go after a drag also counts as a tap on some platforms, so that tap is ignored. */
  const dragged = useRef(false);
  const style = useAnimatedStyle(() => ({ zIndex: up.value ? 10 : 0, transform: [{ translateX: x.value }, { translateY: y.value }, { scale: up.value ? 1.08 : 1 }] }));
  const pan = Gesture.Pan().runOnJS(true).enabled(!disabled).minDistance(8)
    .onStart(() => { dragged.current = true; up.set(1); onStart(); })
    .onUpdate((e) => { x.set(e.translationX); y.set(e.translationY); })
    .onEnd((e, ok) => { if (ok) onDrop(e.absoluteX, e.absoluteY); })
    .onFinalize(() => { x.set(0); y.set(0); up.set(0); onCancel(); });
  return (
    <GestureDetector gesture={pan}>
      <Animated.View style={style}>
        <Pressable accessibilityRole="button" accessibilityLabel={label} disabled={disabled} onPressIn={() => { dragged.current = false; }} onPress={() => { if (!dragged.current) onTap(); }}>{children}</Pressable>
      </Animated.View>
    </GestureDetector>
  );
}

function Face({ text, ghost }: { text: string; ghost?: boolean }) {
  const { c } = useTheme();
  return (
    <View style={{ minHeight: 50, borderRadius: 16, borderWidth: 2, borderBottomWidth: 4, borderColor: c.lineDeep, backgroundColor: ghost ? c.line : c.surface, paddingHorizontal: 16, justifyContent: 'center' }}>
      <T v="target" style={{ fontSize: 24, lineHeight: 36, opacity: ghost ? 0 : 1, userSelect: 'none' }}>{text}</T>
    </View>
  );
}
