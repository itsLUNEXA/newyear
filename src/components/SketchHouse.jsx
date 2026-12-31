/**
 * Seven distinct storybook Hot Air Balloons for "Our Hackathon Memories".
 */
export default function SketchHouse({ houseNumber }) {
  const outline = '#4f1826';
  const cream = '#fff5ea';
  const blush = '#f5a9bc';
  const blushLight = '#fbd7df';
  const burgundy = '#7c2138';
  const basket = '#c98b63';
  const basketDark = '#9e623f';

  const renderBasket = () => (
    <g>
      {/* Ropes */}
      <line x1="94" y1="138" x2="98" y2="152" stroke={outline} strokeWidth="1.8" />
      <line x1="126" y1="138" x2="122" y2="152" stroke={outline} strokeWidth="1.8" />
      <line x1="110" y1="139" x2="110" y2="152" stroke={outline} strokeWidth="1.6" />
      {/* Rim & Woven Basket */}
      <rect x="94" y="151" width="32" height="5" rx="2.5" fill={cream} stroke={outline} strokeWidth="1.8" />
      <path
        d="M96 156 H124 L121 172 C121 174, 118 175, 110 175 C102 175, 99 174, 99 172 Z"
        fill={basket}
        stroke={outline}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <line x1="98" y1="163" x2="122" y2="163" stroke={basketDark} strokeWidth="1.4" />
      <line x1="105" y1="156" x2="106" y2="174" stroke={basketDark} strokeWidth="1.2" />
      <line x1="115" y1="156" x2="114" y2="174" stroke={basketDark} strokeWidth="1.2" />
    </g>
  );

  const renderFlag = (fill) => (
    <g>
      <line x1="110" y1="14" x2="110" y2="30" stroke={outline} strokeWidth="2.2" strokeLinecap="round" />
      <path
        d="M110 14 L132 20 L110 26 Z"
        fill={fill}
        stroke={outline}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </g>
  );

  const envelopePath =
    'M110 29 C148 29, 174 55, 174 84 C174 114, 140 134, 126 140 H94 C80 134, 46 114, 46 84 C46 55, 72 29, 110 29 Z';

  return (
    <svg className="sketch-house__svg" viewBox="0 0 220 182" fill="none" aria-hidden="true">
      <defs>
        <clipPath id={`balloon-clip-${houseNumber}`}>
          <path d={envelopePath} />
        </clipPath>
      </defs>

      {/* Flag at top */}
      {renderFlag(houseNumber === '01' ? cream : houseNumber === '06' ? burgundy : blush)}

      {/* Balloon Envelope */}
      <g clipPath={`url(#balloon-clip-${houseNumber})`}>
        {houseNumber === '01' && (
          <>
            <rect x="40" y="25" width="140" height="120" fill={cream} />
            <path d="M46 25 H72 V145 H46 Z" fill={burgundy} />
            <path d="M84 25 C80 65, 80 105, 86 145 H102 C98 105, 98 65, 102 25 Z" fill={burgundy} />
            <path d="M118 25 C122 65, 122 105, 118 145 H134 C140 105, 140 65, 136 25 Z" fill={burgundy} />
            <path d="M148 25 H176 V145 H148 Z" fill={burgundy} />
          </>
        )}

        {houseNumber === '02' && (
          <>
            <rect x="40" y="25" width="140" height="120" fill={blush} />
            <path d="M84 28 C76 65, 76 105, 92 142 M136 28 C144 65, 144 105, 128 142" stroke="#d97f96" strokeWidth="1.6" fill="none" />
            {[
              [72, 66, 0.85],
              [110, 56, 1],
              [148, 66, 0.85],
              [88, 98, 0.95],
              [132, 98, 0.95],
              [110, 122, 0.8],
            ].map(([cx, cy, s], idx) => (
              <path
                key={idx}
                transform={`translate(${cx}, ${cy}) scale(${s})`}
                d="M0 7 C0 7, -9 0, -9 -5 C-9 -8.5, -6 -11, -3 -11 C-1.2 -11, 0 -9.5, 0 -8 C0 -9.5, 1.2 -11, 3 -11 C6 -11, 9 -8.5, 9 -5 C9 0, 0 7, 0 7 Z"
                fill={blushLight}
              />
            ))}
          </>
        )}

        {houseNumber === '03' && (
          <>
            <rect x="40" y="25" width="140" height="120" fill={cream} />
            {[0, 1, 2, 3, 4].map((row) =>
              [0, 1, 2, 3, 4, 5].map((col) =>
                (row + col) % 2 === 0 ? (
                  <rect
                    key={`${row}-${col}`}
                    x={44 + col * 22}
                    y={28 + row * 22}
                    width="22"
                    height="22"
                    fill={burgundy}
                  />
                ) : null
              )
            )}
          </>
        )}

        {houseNumber === '04' && (
          <>
            <rect x="40" y="25" width="140" height="120" fill={blush} />
            <path d="M84 28 C76 65, 76 105, 92 142 M136 28 C144 65, 144 105, 128 142" stroke="#d97f96" strokeWidth="1.6" fill="none" />
            {[
              [72, 66, 0.9],
              [110, 56, 1.05],
              [148, 66, 0.9],
              [88, 98, 1],
              [132, 98, 1],
              [110, 122, 0.85],
            ].map(([cx, cy, s], idx) => (
              <path
                key={idx}
                transform={`translate(${cx}, ${cy}) scale(${s})`}
                d="M0 -10 L3 -3 L10 -3 L4.5 1.5 L6.5 9 L0 4.5 L-6.5 9 L-4.5 1.5 L-10 -3 L-3 -3 Z"
                fill={blushLight}
              />
            ))}
          </>
        )}

        {houseNumber === '05' && (
          <>
            <rect x="40" y="25" width="140" height="120" fill={cream} />
            {[
              [76, 62, 0.9],
              [138, 62, 0.9],
              [110, 96, 1.15],
              [74, 112, 0.85],
              [144, 112, 0.85],
            ].map(([cx, cy, s], idx) => (
              <g key={idx} transform={`translate(${cx}, ${cy}) scale(${s})`}>
                {[0, 72, 144, 216, 288].map((deg) => (
                  <ellipse
                    key={deg}
                    cx="0"
                    cy="-8"
                    rx="4.2"
                    ry="6.5"
                    transform={`rotate(${deg})`}
                    fill={burgundy}
                  />
                ))}
                <circle cx="0" cy="0" r="3.5" fill={cream} />
              </g>
            ))}
          </>
        )}

        {houseNumber === '06' && (
          <>
            <rect x="40" y="25" width="140" height="120" fill={burgundy} />
            <path
              d="M40 58 Q65 48 90 58 T140 58 T185 58"
              stroke={cream}
              strokeWidth="7"
              fill="none"
            />
            <path
              d="M40 86 Q65 76 90 86 T140 86 T185 86"
              stroke={cream}
              strokeWidth="7"
              fill="none"
            />
            <path
              d="M40 114 Q65 104 90 114 T140 114 T185 114"
              stroke={cream}
              strokeWidth="7"
              fill="none"
            />
          </>
        )}

        {houseNumber === '07' && (
          <>
            <rect x="40" y="25" width="140" height="120" fill={blush} />
            <path d="M68 25 C60 65, 60 105, 74 145 H94 C86 105, 86 65, 92 25 Z" fill={cream} />
            <path d="M128 25 C134 65, 134 105, 126 145 H146 C160 105, 160 65, 152 25 Z" fill={cream} />
            <path
              d="M110 100 C110 100, 96 89, 96 80 C96 74, 101 70, 106 70 C108.5 70, 110 72, 110 74 C110 72, 111.5 70, 114 70 C119 70, 124 74, 124 80 C124 89, 110 100, 110 100 Z"
              fill={burgundy}
            />
          </>
        )}
      </g>

      {/* Crisp Storybook Outline */}
      <path d={envelopePath} stroke={outline} strokeWidth="2.4" strokeLinejoin="round" />

      {/* Cute burst accent on Balloon 01 */}
      {houseNumber === '01' && (
        <path
          d="M28 56 L18 48 M34 44 L28 32 M24 68 L12 66"
          stroke={outline}
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      )}

      {/* Basket */}
      {renderBasket()}
    </svg>
  );
}
