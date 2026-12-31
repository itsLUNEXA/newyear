/**
 * Full-bleed layered soft felt clouds, gold 4-point stars, heart-loop curves,
 * and 3D-shaded pink & burgundy steam locomotive with billowing steam trail.
 */
export function SkyWoolBackdrop() {
  return (
    <svg
      className="train-sky-backdrop"
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <filter id="soft-cloud-shadow" x="-8%" y="-8%" width="116%" height="120%">
          <feDropShadow dx="0" dy="6" stdDeviation="10" floodColor="#8b4252" floodOpacity="0.12" />
        </filter>
        <linearGradient id="skyCloudBlush" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fbe9ed" />
          <stop offset="100%" stopColor="#f2cfd6" />
        </linearGradient>
        <linearGradient id="skyCloudCream" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fffaf4" />
          <stop offset="70%" stopColor="#faeae7" />
          <stop offset="100%" stopColor="#f0d5da" />
        </linearGradient>
      </defs>

      {/* Top-Left & Top-Right Corner Clouds */}
      <g filter="url(#soft-cloud-shadow)">
        <path
          d="M-60 -20 H420 C395 45, 325 75, 260 58 C222 114, 130 126, 70 92 C25 140, -35 135, -60 115 Z"
          fill="url(#skyCloudBlush)"
        />
        <path
          d="M1020 -20 H1500 V250 C1430 250, 1370 208, 1345 156 C1280 184, 1200 154, 1180 96 C1120 110, 1055 55, 1020 -20 Z"
          fill="url(#skyCloudBlush)"
        />
        {/* Mid-Background Billowing Clouds behind the Train */}
        <path
          d="M-40 530 C20 405, 150 400, 200 468 C248 360, 405 358, 455 455 C505 415, 585 430, 625 495 C675 445, 765 455, 800 520 C855 432, 995 428, 1045 505 C1105 402, 1275 392, 1335 485 C1385 445, 1450 460, 1480 535 V720 H-40 Z"
          fill="url(#skyCloudCream)"
        />
      </g>

      {/* Delicate pink heart-loop line at top-right */}
      <path
        d="M1140 165 Q1245 192 1315 152 C1330 128, 1358 128, 1350 154 C1342 174, 1318 162, 1315 152 Q1375 174 1455 148"
        stroke="rgba(197, 130, 142, 0.7)"
        strokeWidth="1.8"
        strokeLinecap="round"
      />

      {/* Champagne-Gold 4-Point Stars */}
      <path d="M126 176 L129 184 L137 187 L129 190 L126 198 L123 190 L115 187 L123 184 Z" fill="#d6b272" opacity="0.72" />
      <path d="M298 122 L303 136 L317 141 L303 146 L298 160 L293 146 L279 141 L293 136 Z" fill="#d6b272" opacity="0.82" />
      <path d="M1018 82 L1022 92 L1032 96 L1022 100 L1018 110 L1014 100 L1004 96 L1014 92 Z" fill="#d6b272" opacity="0.78" />
      <path d="M942 326 L946 338 L958 342 L946 346 L942 358 L938 346 L926 342 L938 338 Z" fill="#d6b272" opacity="0.78" />
      <path d="M1354 88 L1358 98 L1368 102 L1358 106 L1354 116 L1350 106 L1340 102 L1350 98 Z" fill="#d6b272" opacity="0.75" />
    </svg>
  );
}

export function ForegroundCloudBank() {
  return (
    <>
      {/* Left Foreground Cloud framing lower locomotive front */}
      <svg
        className="train-clouds-fg train-clouds-fg--left"
        viewBox="0 0 380 230"
        preserveAspectRatio="none"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="fgLeftCream" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fffaf4" />
            <stop offset="100%" stopColor="#f4dbe0" />
          </linearGradient>
          <linearGradient id="fgLeftBlush" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fae7ea" />
            <stop offset="100%" stopColor="#ecc6ce" />
          </linearGradient>
        </defs>
        <path
          d="M-20 230 V90 C22 72, 78 85, 104 125 C138 96, 196 108, 214 156 C252 145, 296 168, 310 230 Z"
          fill="url(#fgLeftCream)"
          filter="url(#soft-cloud-shadow)"
        />
        <path
          d="M-20 230 V148 C18 135, 68 148, 92 178 C128 154, 182 164, 202 200 C235 190, 268 206, 282 230 Z"
          fill="url(#fgLeftBlush)"
        />
      </svg>

      {/* Full-Width Continuous Bottom Foreground Clouds */}
      <svg
        className="train-clouds-fg train-clouds-fg--bottom"
        viewBox="0 0 1440 165"
        preserveAspectRatio="none"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="fgBottomCream" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fffaf4" />
            <stop offset="100%" stopColor="#f3d8dd" />
          </linearGradient>
          <linearGradient id="fgBottomBlush" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fae9ec" />
            <stop offset="100%" stopColor="#ecc5cd" />
          </linearGradient>
        </defs>
        <path
          d="M-30 165 C25 78, 125 75, 175 112 C235 55, 345 62, 395 118 C445 92, 515 98, 555 132 C610 98, 685 102, 725 135 C785 95, 875 98, 920 132 C975 82, 1075 82, 1125 118 C1185 52, 1305 55, 1360 108 C1405 82, 1445 92, 1470 165 Z"
          fill="url(#fgBottomCream)"
          filter="url(#soft-cloud-shadow)"
        />
        <path
          d="M-30 165 C45 112, 140 115, 195 142 C265 98, 365 105, 415 148 C485 122, 565 128, 615 155 C685 125, 765 128, 820 155 C895 118, 985 122, 1040 150 C1120 102, 1235 105, 1295 145 C1355 118, 1425 122, 1470 165 Z"
          fill="url(#fgBottomBlush)"
        />
      </svg>
    </>
  );
}

export function FeltLocomotive() {
  return (
    <div className="locomotive-wrap" aria-hidden="true">
      {/* Sculpted Cream Steam Plume */}
      <svg
        className="loco-steam-plume"
        viewBox="0 0 185 95"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M28 84 C16 74, 18 56, 34 52 C32 34, 52 22, 70 30 C82 14, 110 14, 122 28 C140 22, 160 34, 156 52 C142 62, 120 62, 106 54 C92 66, 70 64, 58 58 C48 72, 36 82, 28 84 Z"
          fill="#fff9f1"
          stroke="#e8cfd4"
          strokeWidth="1.4"
          filter="url(#soft-cloud-shadow)"
        />
      </svg>

      <svg
        className="locomotive-svg"
        viewBox="0 0 288 184"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="locoBoilerGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#6b162a" />
            <stop offset="55%" stopColor="#541020" />
            <stop offset="100%" stopColor="#3c0915" />
          </linearGradient>
          <linearGradient id="locoCabGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#7a1e33" />
            <stop offset="100%" stopColor="#521020" />
          </linearGradient>
          <linearGradient id="locoRoofGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4c0e1c" />
            <stop offset="100%" stopColor="#320711" />
          </linearGradient>
          <linearGradient id="locoGoldGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#f0d9a8" />
            <stop offset="100%" stopColor="#c79e58" />
          </linearGradient>
        </defs>

        {/* Cowcatcher */}
        <path
          d="M42 134 L18 148 H44 Z"
          fill="#3e201b"
          stroke="#2c1512"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />

        {/* Chimney with champagne-gold cap */}
        <path
          d="M66 42 H90 L86 78 H70 L66 42 Z"
          fill="url(#locoRoofGrad)"
          stroke="#2c1512"
          strokeWidth="2"
        />
        <rect
          x="61"
          y="35"
          width="34"
          height="9"
          rx="4.5"
          fill="url(#locoGoldGrad)"
          stroke="#3e201b"
          strokeWidth="1.5"
        />

        {/* Steam Dome */}
        <path
          d="M110 76 C110 61, 130 61, 130 76 Z"
          fill="url(#locoRoofGrad)"
          stroke="#d6b272"
          strokeWidth="1.6"
        />

        {/* Boiler */}
        <rect
          x="46"
          y="76"
          width="116"
          height="58"
          rx="18"
          fill="url(#locoBoilerGrad)"
          stroke="#2c1512"
          strokeWidth="2.2"
        />
        <rect x="76" y="77" width="4.5" height="56" fill="url(#locoGoldGrad)" opacity="0.88" />
        <rect x="134" y="77" width="4.5" height="56" fill="url(#locoGoldGrad)" opacity="0.88" />
        <rect
          x="52"
          y="82"
          width="104"
          height="46"
          rx="13"
          stroke="rgba(246, 205, 214, 0.38)"
          strokeWidth="1.2"
          strokeDasharray="4 4"
        />

        {/* Soft Blush-Pink Heart Emblem on Boiler */}
        <path
          d="M107 117 C107 117, 94 108, 94 99 C94 94, 98 91, 102 91 C104.5 91, 106 92.8, 107 94.5 C108 92.8, 109.5 91, 112 91 C116 91, 120 94, 120 99 C120 108, 107 117, 107 117 Z"
          fill="#f6cdd6"
          stroke="#3e201b"
          strokeWidth="1.5"
        />

        {/* Wine-Maroon & Blush Nose */}
        <ellipse cx="46" cy="105" rx="15" ry="26" fill="#7d2237" stroke="#2c1512" strokeWidth="2" />
        <ellipse cx="43" cy="105" rx="9" ry="18" fill="#9a344b" />
        <circle cx="38" cy="105" r="4" fill="url(#locoGoldGrad)" />

        {/* Cab */}
        <rect
          x="158"
          y="48"
          width="86"
          height="86"
          rx="13"
          fill="url(#locoCabGrad)"
          stroke="#2c1512"
          strokeWidth="2.2"
        />
        <rect
          x="164"
          y="54"
          width="74"
          height="74"
          rx="9"
          stroke="rgba(246, 205, 214, 0.38)"
          strokeWidth="1.2"
          strokeDasharray="4 4"
        />

        {/* Cab Roof */}
        <rect
          x="150"
          y="39"
          width="102"
          height="13"
          rx="6.5"
          fill="url(#locoRoofGrad)"
          stroke="#2c1512"
          strokeWidth="1.8"
        />
        <line
          x1="158"
          y1="45.5"
          x2="244"
          y2="45.5"
          stroke="rgba(240, 217, 168, 0.65)"
          strokeWidth="1.4"
          strokeDasharray="5 4"
        />

        {/* Warm Cream Cab Window with Soft Blush-Pink Heart */}
        <rect x="179" y="64" width="44" height="32" rx="7" fill="#FFF7EB" stroke="#3e201b" strokeWidth="2" />
        <path
          d="M201 87 C201 87, 193 81, 193 76 C193 73, 195.5 71, 198 71 C199.6 71, 200.5 72, 201 73.2 C201.5 72, 202.4 71, 204 71 C206.5 71, 209 73, 209 76 C209 81, 201 87, 201 87 Z"
          fill="#f2a9ba"
          stroke="#541020"
          strokeWidth="1"
        />

        {/* Dark Chocolate Chassis Base */}
        <rect x="34" y="130" width="218" height="12" rx="6" fill="#3e201b" stroke="#2c1512" strokeWidth="1.8" />

        {/* 3 Dark Chocolate Wheels with Soft Blush-Pink Hearts */}
        <g className="loco-wheel">
          <circle cx="72" cy="148" r="18" fill="#3e201b" stroke="#2c1512" strokeWidth="2.2" />
          <circle cx="72" cy="148" r="11" fill="#FFF7EB" stroke="#d6b272" strokeWidth="1.2" />
          <path d="M72 153 C72 153, 67 149, 67 146 C67 144.2, 68.5 143, 70 143 C71 143, 71.7 143.7, 72 144.5 C72.3 143.7, 73 143, 74 143 C75.5 143, 77 144.2, 77 146 C77 149, 72 153, 72 153 Z" fill="#f2a9ba" />
        </g>
        <g className="loco-wheel">
          <circle cx="118" cy="148" r="18" fill="#3e201b" stroke="#2c1512" strokeWidth="2.2" />
          <circle cx="118" cy="148" r="11" fill="#FFF7EB" stroke="#d6b272" strokeWidth="1.2" />
          <path d="M118 153 C118 153, 113 149, 113 146 C113 144.2, 114.5 143, 116 143 C117 143, 117.7 143.7, 118 144.5 C118.3 143.7, 119 143, 120 143 C121.5 143, 123 144.2, 123 146 C123 149, 118 153, 118 153 Z" fill="#f2a9ba" />
        </g>
        <g className="loco-wheel">
          <circle cx="198" cy="144" r="24" fill="#3e201b" stroke="#2c1512" strokeWidth="2.4" />
          <circle cx="198" cy="144" r="15" fill="#FFF7EB" stroke="#d6b272" strokeWidth="1.4" />
          <path d="M198 151 C198 151, 191 146, 191 142 C191 139.5, 193 138, 195 138 C196.4 138, 197.4 139, 198 140 C198.6 139, 199.6 138, 201 138 C203 138, 205 139.5, 205 142 C205 146, 198 151, 198 151 Z" fill="#f2a9ba" />
        </g>
      </svg>
    </div>
  );
}
