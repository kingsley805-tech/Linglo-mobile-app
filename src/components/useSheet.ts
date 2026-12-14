import type { BottomSheetModal } from '@gorhom/bottom-sheet';
import { useCallback, useEffect, useRef } from 'react';
import { BackHandler } from 'react-native';

/**
 * Drives a BottomSheetModal from state: presents when `content` is set, dismisses when it becomes null.
 * Never calls dismiss() on a sheet that isn't showing. The library would treat it as "dismissing" and refuse to open again.
 */
export function useSheet(content: object | null, onClose: () => void) {
  const ref = useRef<BottomSheetModal>(null);
  const shown = useRef(false);
  useEffect(() => {
    if (content) { shown.current = true; ref.current?.present(); }
    else if (shown.current) { shown.current = false; ref.current?.dismiss(); }
  }, [content]);

  const isOpen = !!content;
  useEffect(() => {
    if (!isOpen) return;
    const sub = BackHandler.addEventListener('hardwareBackPress', () => { ref.current?.dismiss(); return true; });
    return () => sub.remove();
  }, [isOpen]);

  const onDismiss = useCallback(() => { shown.current = false; onClose(); }, [onClose]);
  return { ref, onDismiss };
}
