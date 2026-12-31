import { useId, type CSSProperties } from 'react';
import { Watch } from '../motion/watch';

/**
 * A band in the style of Al Sadu, the woven patterns of the Bedouin: horse teeth, triangles and
 * diamonds between plain threads. It weaves itself across the page when it comes into view.
 */
export function Sadu({ className = '' }: { className?: string }) {
  const id = useId();
  return (
    <Watch amount={0} aria-hidden="true" className={`overflow-hidden ${className}`}>
      <svg className="sadu block h-13 w-full" style={{ '--i': 0 } as CSSProperties}>
        <defs>
          <pattern id={id} width="72" height="52" patternUnits="userSpaceOnUse">
            <path d="M0 0h72v52H0z" className="fill-ink" />
            <path d="M0 2h72v3H0zM0 47h72v3H0z" className="fill-coral" />
            <path d="M0 8h6v4H0zM12 8h6v4h-6zM24 8h6v4h-6zM36 8h6v4h-6zM48 8h6v4h-6zM60 8h6v4h-6zM6 40h6v4H6zM18 40h6v4h-6zM30 40h6v4h-6zM42 40h6v4h-6zM54 40h6v4h-6zM66 40h6v4h-6z" className="fill-white" />
            {/* The big diamonds, one inside the other. */}
            <path d="M36 14 54 26 36 38 18 26z" className="fill-violet" />
            <path d="M36 18.5 47.5 26 36 33.5 24.5 26z" className="fill-ink" />
            <path d="M36 22 42 26 36 30 30 26z" className="fill-coral" />
            {/* Half diamonds at the edges, so the pattern runs on. */}
            <path d="M0 14 18 26 0 38zM72 14 54 26 72 38z" className="fill-violet-light" />
            <path d="M0 19 10.5 26 0 33zM72 19 61.5 26 72 33z" className="fill-ink" />
            <path d="M0 23 4.5 26 0 29zM72 23 67.5 26 72 29z" className="fill-white" />
            <path d="M18 14 22.5 17 18 20 13.5 17zM54 14 58.5 17 54 20 49.5 17zM18 32 22.5 35 18 38 13.5 35zM54 32 58.5 35 54 38 49.5 35z" className="fill-pink" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${id})`} />
      </svg>
    </Watch>
  );
}
