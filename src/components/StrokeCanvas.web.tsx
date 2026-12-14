import Svg, { G, Path } from 'react-native-svg';
import { BOX } from '@/lib/strokes';
import type { CanvasPath } from './StrokeCanvas';

export function StrokeCanvas({ paths, size }: { paths: CanvasPath[]; size: number }) {
  return (
    <Svg width={size} height={size} viewBox={`0 0 ${BOX} ${BOX}`} style={{ pointerEvents: 'none' } as object}>
      {paths.map((p, i) => (
        <G key={i} transform={`translate(${p.dx} ${p.dy}) scale(${p.scale})`}>
          <Path d={p.d} stroke={p.color} strokeWidth={p.width} strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </G>
      ))}
    </Svg>
  );
}
