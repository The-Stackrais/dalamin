import type { CSSProperties } from 'react';

const marks = {
  underline: { box: '0 0 300 24', paths: ['M4 13C62 5 158 3 296 9', 'M38 20C108 14 188 13 246 17'], width: 5 },
  circle: { box: '0 0 220 92', paths: ['M168 12C104 -3 20 8 9 44C1 74 72 88 132 83C188 78 219 58 209 35C199 13 140 4 92 11'], width: 4 },
  arrow: { box: '0 0 100 72', paths: ['M6 8C26 50 58 60 90 51', 'M72 36C80 43 86 47 91 51C84 56 78 60 71 66'], width: 4 },
  tick: { box: '0 0 40 40', paths: ['M5 22C9 26 12 30 15 35C20 23 27 12 37 5'], width: 5 },
  strike: { box: '0 0 200 30', paths: ['M4 18C62 10 130 12 196 8'], width: 5 },
} as const;

type Props = {
  mark: keyof typeof marks;
  className?: string;
  style?: CSSProperties;
};

/** A pen mark. It draws itself when the surrounding <Watch> comes into view. */
export function Pen({ mark, className = '', style }: Props) {
  const { box, paths, width } = marks[mark];
  return (
    <svg
      viewBox={box}
      fill="none"
      stroke="currentColor"
      strokeWidth={width}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      style={style}
      className={`pen pen-${mark} pointer-events-none overflow-visible ${className}`}
    >
      {paths.map((d, index) => (
        <path key={d} d={d} pathLength="1" style={{ '--i': index } as CSSProperties} />
      ))}
    </svg>
  );
}
