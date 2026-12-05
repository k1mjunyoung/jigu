import { EARTH, TRAJECTORY } from "./logo-paths";

export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 561 198" role="img" aria-label="jigu" fill="currentColor" className={className}>
      {/* 심볼: 지구, 비행 궤적, 발사체 */}
      <g transform="translate(-13.9 -6) scale(2.1)">
        <path d={EARTH} />
        <path d={TRAJECTORY} />
        <circle cx="92" cy="29.7" r="8.5" />
      </g>
      {/* 글자: j, i, g, u */}
      <g transform="translate(231.2 48)">
        <g fill="none" stroke="currentColor" strokeWidth="24">
          <path d="M40 0v103c0 19-14 31-34 31" />
          <path d="M88 0v100" />
          <circle cx="168" cy="50" r="38" />
          <path d="M206 0v100c0 21-16 34-38 34h-20" />
          <path d="M252 0v55a33 33 0 0 0 66 0V0" />
        </g>
        <circle cx="40" cy="-30" r="14" />
        <circle cx="88" cy="-30" r="14" />
      </g>
    </svg>
  );
}
