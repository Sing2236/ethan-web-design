type HddMarkProps = {
  className?: string;
  /** unique suffix so the mask id is valid when the mark appears twice */
  id?: string;
};

export function HddMark({ className, id = 'hdd' }: HddMarkProps) {
  const gapId = `${id}-gap`;

  return (
    <svg
      className={className}
      viewBox="-16 0 252 96"
      role="img"
      aria-label="HDD"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <mask
          id={gapId}
          maskUnits="userSpaceOnUse"
          x="-16"
          y="0"
          width="252"
          height="96"
        >
          <rect x="-16" y="0" width="252" height="96" fill="#ffffff" />
          <path
            d="M160 10 H188 C220 10 238 28 238 48 C238 68 220 86 188 86 H160 Z"
            fill="none"
            stroke="#000000"
            strokeWidth="11"
          />
        </mask>
      </defs>

      <g transform="skewX(-9)">
        {/* H + first D, with a cut where the second D overlaps */}
        <g mask={`url(#${gapId})`} fill="#f2ead8">
          <path d="M14 10 H42 L30 86 H2 Z" />
          <path d="M28 47 C48 33 72 27 104 31 L104 53 C74 50 52 58 38 73 Z" />
          <path
            fillRule="evenodd"
            d="M96 10 H124 C156 10 174 28 174 48 C174 68 156 86 124 86 H96 Z M118 31 H124 C138 31 146 38 146 48 C146 58 138 65 124 65 H118 Z"
          />
        </g>

        {/* second D */}
        <path
          fill="#f2ead8"
          fillRule="evenodd"
          d="M160 10 H188 C220 10 238 28 238 48 C238 68 220 86 188 86 H160 Z M182 31 H188 C202 31 210 38 210 48 C210 58 202 65 188 65 H182 Z"
        />
      </g>
    </svg>
  );
}
