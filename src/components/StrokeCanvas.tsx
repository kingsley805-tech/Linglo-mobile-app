import { Canvas, Group, Path } from '@shopify/react-native-skia';
import { BOX } from '@/lib/strokes';

export interface CanvasPath { d: string; color: string; width: number; dx: number; dy: number; scale: number }

/** Paints paths given in the 109-unit stroke box. Skia on device; see StrokeCanvas.web.tsx for the browser. */
export function StrokeCanvas({ paths, size }: { paths: CanvasPath[]; size: number }) {
  const k = size / BOX;
  return (
    <Canvas style={{ width: size, height: size }} pointerEvents="none">
      {paths.map((p, i) => (
        <Group key={i} transform={[{ translateX: p.dx * k }, { translateY: p.dy * k }, { scale: p.scale * k }]}>
          <Path path={p.d} color={p.color} style="stroke" strokeWidth={p.width} strokeCap="round" strokeJoin="round" />
        </Group>
      ))}
    </Canvas>
  );
}
