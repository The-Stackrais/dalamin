import type { CSSProperties } from 'react';
import { Watch } from '../motion/watch';

/** New York on one side, Riyadh on the other, and a paper plane between them. One line each. */
const lines = [
  // New York: Empire State, Chrysler, One World Trade Center, Brooklyn Bridge
  'M112 170V80h9V60h8V42h7V24h6V4M142 24h6v18h7v18h8v20h9v90',
  'M204 170V70C204 48 214 40 221 12C228 40 238 48 238 70V170M206 62C212 50 230 50 236 62M210 50C215 41 227 41 232 50',
  'M270 170V64L286 30L302 64V170M286 30V8M270 64L286 170L302 64',
  'M330 156C362 146 378 116 392 92C420 152 486 152 512 92C526 116 542 146 574 156M330 156H574M384 170V92h16V170M504 170V92h16V170M344 151V156M360 141V156M416 126V156M434 139V156M452 143V156M470 139V156M488 126V156M544 141V156M560 151V156',
  // Riyadh: palms, PIF Tower, Kingdom Centre, Al Faisaliah, Masmak Fort
  'M744 170C747 150 744 136 749 118M749 118C740 105 727 107 722 118M749 118C745 100 731 96 722 101M749 118C758 105 771 107 776 118M749 118C753 100 767 96 776 101M749 118C748 104 751 96 757 90',
  'M808 170V58L822 34L838 24L848 58V170M822 34V170M808 58L848 98M808 110L848 150M838 24L822 76',
  'M884 170V74C884 44 892 24 897 8C897 46 902 66 911 66C920 66 925 46 925 8C930 24 938 44 938 74V170M896 12H926',
  'M968 170L998 26L1028 170M998 26V8M980 112H1016M973 146H1023M989 70C989 58 1007 58 1007 70C1007 82 989 82 989 70',
  'M1056 170V122h7v-7h7v7h7v-7h7v7h7v-7h7v7h7V170M1105 170V100h6v-8h7v8h7v-8h7v8h7v-8h7v8h6V170M1070 170V150C1070 138 1088 138 1088 150V170M1124 116V128M1136 116V128',
  'M1176 170C1174 156 1176 146 1173 134M1173 134C1166 124 1157 126 1153 134M1173 134C1180 124 1189 126 1193 134M1173 134C1172 122 1165 116 1158 117M1173 134C1175 122 1182 116 1189 118',
];

export function Skyline({ className = '' }: { className?: string }) {
  return (
    <Watch amount={0.1} aria-hidden="true" className={`pointer-events-none overflow-hidden ${className}`}>
      <svg viewBox="96 0 1112 172" className="skyline mx-auto block w-[max(100%,62rem)] text-violet-light max-lg:-translate-x-[calc(var(--dir)*-1*(62rem-100vw)/2)]" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        {lines.map((d, index) => (
          <path key={d} d={d} pathLength="1" className="line" style={{ '--i': index } as CSSProperties} />
        ))}
        <path d="M96 170H1208" pathLength="1" className="line" style={{ '--i': 0 } as CSSProperties} />
        <path d="M584 118C616 64 668 48 708 74" strokeDasharray="1 9" className="stroke-coral" strokeWidth="2.4" />
        <path d="M722 84L699 82L707 74L703 64Z" className="fill-coral stroke-coral" />
      </svg>
    </Watch>
  );
}
