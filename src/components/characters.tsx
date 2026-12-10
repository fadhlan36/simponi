"use client";

import { useId, type SVGProps } from "react";

/** Chibi girl with lavender twin-tails, resting her chin on her hands. */
export function ChibiGirl({ className, ...props }: SVGProps<SVGSVGElement>) {
  const uid = useId().replace(/:/g, "");
  const hair = `hair-${uid}`;
  const eye = `eye-${uid}`;
  const skin = `skin-${uid}`;
  const glow = `glow-${uid}`;

  return (
    <svg
      viewBox="0 0 220 240"
      className={className}
      role="img"
      aria-label="Poni, maskot Simponi: gadis chibi berambut ungu yang tersenyum menyemangati"
      {...props}
    >
      <defs>
        <linearGradient id={hair} x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0" stopColor="#D7C8FF" />
          <stop offset="0.55" stopColor="#B79CFC" />
          <stop offset="1" stopColor="#9C7BF6" />
        </linearGradient>
        <radialGradient id={eye} cx="0.5" cy="0.32" r="0.78">
          <stop offset="0" stopColor="#B78BFF" />
          <stop offset="0.45" stopColor="#8B5CF6" />
          <stop offset="1" stopColor="#5A2FB8" />
        </radialGradient>
        <linearGradient id={skin} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFF3EC" />
          <stop offset="1" stopColor="#FFE2D3" />
        </linearGradient>
        <radialGradient id={glow} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.95" />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* ambient glow */}
      <circle cx="110" cy="112" r="104" fill={`url(#${glow})`} opacity="0.55" />

      {/* twin tails */}
      <g fill={`url(#${hair})`}>
        <ellipse cx="30" cy="126" rx="25" ry="50" transform="rotate(-11 30 126)" />
        <ellipse cx="190" cy="126" rx="25" ry="50" transform="rotate(11 190 126)" />
        <circle cx="22" cy="168" r="15" />
        <circle cx="198" cy="168" r="15" />
      </g>
      <g stroke="#A98CFB" strokeWidth="2" strokeLinecap="round" opacity="0.55" fill="none">
        <path d="M26 92c-7 18-8 40-3 60" />
        <path d="M194 92c7 18 8 40 3 60" />
      </g>

      {/* hair ties */}
      <g fill="#FFD1E6" stroke="#F79ECB" strokeWidth="2">
        <rect x="42" y="80" width="15" height="11" rx="5.5" transform="rotate(-18 49 85)" />
        <rect x="163" y="80" width="15" height="11" rx="5.5" transform="rotate(18 170 85)" />
      </g>

      {/* head */}
      <ellipse cx="110" cy="106" rx="57" ry="55" fill={`url(#${skin})`} />

      {/* ears */}
      <ellipse cx="58" cy="112" rx="8" ry="11" fill="#FFE2D3" />
      <ellipse cx="162" cy="112" rx="8" ry="11" fill="#FFE2D3" />

      {/* hair cap + wavy fringe */}
      <path
        d="M53 104C53 64 78 41 110 41c32 0 57 23 57 63 0 0-6-12-13-16-2 12-9 19-17 19 2-11-2-17-9-19-2 12-9 18-18 18 0-11-4-17-11-19-4 11-13 17-23 15-2 10-10 13-23 12Z"
        fill={`url(#${hair})`}
      />
      <path
        d="M44 84c-3 14 0 26 4 34"
        stroke="#A98CFB"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
        opacity="0.6"
      />

      {/* eyebrows */}
      <g stroke="#B79CFC" strokeWidth="3.4" strokeLinecap="round" fill="none">
        <path d="M78 92c4-3 10-3 14 0" />
        <path d="M128 92c4-3 10-3 14 0" />
      </g>

      {/* eyes */}
      <g>
        <ellipse cx="88" cy="118" rx="15" ry="17.5" fill="#FFFDFF" />
        <ellipse cx="132" cy="118" rx="15" ry="17.5" fill="#FFFDFF" />
        <ellipse cx="88" cy="119" rx="11.5" ry="14.5" fill={`url(#${eye})`} />
        <ellipse cx="132" cy="119" rx="11.5" ry="14.5" fill={`url(#${eye})`} />
        <ellipse cx="88" cy="121" rx="5.5" ry="7.5" fill="#3E2470" />
        <ellipse cx="132" cy="121" rx="5.5" ry="7.5" fill="#3E2470" />
        <circle cx="83" cy="111" r="4.6" fill="#FFFFFF" />
        <circle cx="127" cy="111" r="4.6" fill="#FFFFFF" />
        <circle cx="93" cy="127" r="2.3" fill="#FFFFFF" opacity="0.8" />
        <circle cx="137" cy="127" r="2.3" fill="#FFFFFF" opacity="0.8" />
        <path d="M73 106c4-7 12-10 20-9" stroke="#4A2E6E" strokeWidth="3" strokeLinecap="round" fill="none" />
        <path d="M147 106c-4-7-12-10-20-9" stroke="#4A2E6E" strokeWidth="3" strokeLinecap="round" fill="none" />
      </g>

      {/* blush */}
      <ellipse cx="66" cy="136" rx="10" ry="6" fill="#FFA8C5" opacity="0.5" />
      <ellipse cx="154" cy="136" rx="10" ry="6" fill="#FFA8C5" opacity="0.5" />

      {/* mouth */}
      <path d="M103 141c4.5 7 9.5 7 14 0" stroke="#C2677C" strokeWidth="2.8" strokeLinecap="round" fill="none" />

      {/* body */}
      <path d="M66 214c0-22 20-34 44-34s44 12 44 34v10H66Z" fill="#EFE7FF" />
      <path d="M66 214c0-22 20-34 44-34s44 12 44 34" fill="none" stroke="#DCCEFF" strokeWidth="2.5" />

      {/* hands */}
      <ellipse cx="88" cy="162" rx="14" ry="10" fill={`url(#${skin})`} />
      <ellipse cx="132" cy="162" rx="14" ry="10" fill={`url(#${skin})`} />
      <path d="M79 161c3 3 8 4 12 2M141 161c-3 3-8 4-12 2" stroke="#F2C6B4" strokeWidth="2" strokeLinecap="round" fill="none" />

      {/* bow */}
      <g transform="translate(50 52) rotate(-12)">
        <path d="M0 0c-9-9-22-6-22 4s13 13 22 4Z" fill="#FFC7DE" stroke="#F58FBC" strokeWidth="2.4" />
        <path d="M4 8c9 9 22 6 22-4S13 0 4 8Z" fill="#FFC7DE" stroke="#F58FBC" strokeWidth="2.4" />
        <circle cx="2" cy="4" r="5.2" fill="#FFAEDA" stroke="#F58FBC" strokeWidth="2" />
      </g>

      {/* sparkles */}
      <g fill="#FFD766">
        <path d="M38 44l3.4 8.6L50 56l-8.6 3.4L38 68l-3.4-8.6L26 56l8.6-3.4z" />
        <path d="M180 62l2.6 6.4 6.4 2.6-6.4 2.6-2.6 6.4-2.6-6.4-6.4-2.6 6.4-2.6z" opacity="0.85" />
      </g>
      <g fill="#FFB3D9">
        <path d="M196 24c6 0 10 4 10 9 0 6-10 13-10 13s-10-7-10-13c0-5 4-9 10-9Z" opacity="0.85" />
      </g>
    </svg>
  );
}

/** Piggy bank mascot with a coin dropping in. */
export function PiggyMascot({ className, ...props }: SVGProps<SVGSVGElement>) {
  const uid = useId().replace(/:/g, "");
  const body = `pig-${uid}`;

  return (
    <svg
      viewBox="0 0 160 150"
      className={className}
      role="img"
      aria-label="Celengan babi pink milik Poni"
      {...props}
    >
      <defs>
        <linearGradient id={body} x1="0.1" y1="0" x2="0.7" y2="1">
          <stop offset="0" stopColor="#FFD4E6" />
          <stop offset="0.6" stopColor="#FFB6D5" />
          <stop offset="1" stopColor="#FCA3C6" />
        </linearGradient>
      </defs>

      {/* legs */}
      <rect x="45" y="118" width="20" height="18" rx="9" fill="#F7A6C6" />
      <rect x="95" y="118" width="20" height="18" rx="9" fill="#F7A6C6" />

      {/* ears */}
      <path d="M46 52c-6-14 2-22 10-18 6 3 8 10 8 16Z" fill="#FCA3C6" />
      <path d="M114 52c6-14-2-22-10-18-6 3-8 10-8 16Z" fill="#FCA3C6" />

      {/* body */}
      <ellipse cx="80" cy="92" rx="54" ry="42" fill={`url(#${body})`} />
      <ellipse cx="80" cy="97" rx="46" ry="33" fill="#FFC9DF" opacity="0.55" />

      {/* coin slot */}
      <rect x="68" y="56" width="24" height="6" rx="3" fill="#E07CA6" />

      {/* snout */}
      <ellipse cx="80" cy="101" rx="19" ry="14" fill="#FFA8C9" />
      <ellipse cx="73" cy="101" rx="2.6" ry="4" fill="#E07CA6" />
      <ellipse cx="87" cy="101" rx="2.6" ry="4" fill="#E07CA6" />

      {/* eyes */}
      <circle cx="60" cy="84" r="5" fill="#5C3350" />
      <circle cx="100" cy="84" r="5" fill="#5C3350" />
      <circle cx="58.4" cy="82.2" r="1.7" fill="#FFFFFF" />
      <circle cx="98.4" cy="82.2" r="1.7" fill="#FFFFFF" />

      {/* blush */}
      <ellipse cx="50" cy="96" rx="7" ry="4.4" fill="#FF7FB2" opacity="0.45" />
      <ellipse cx="110" cy="96" rx="7" ry="4.4" fill="#FF7FB2" opacity="0.45" />

      {/* tail */}
      <path
        d="M134 92c10-2 12 8 6 11-5 3-9-2-6-6"
        fill="none"
        stroke="#F48FBB"
        strokeWidth="4"
        strokeLinecap="round"
      />

      {/* coin */}
      <g>
        <ellipse cx="80" cy="34" rx="15" ry="14" fill="#FFD97D" stroke="#F2BE4E" strokeWidth="2.5" />
        <ellipse cx="80" cy="34" rx="9" ry="8.4" fill="#FFF0BF" />
        <path d="M80 28.6v10.8M77 31.4h5a2.6 2.6 0 0 1 0 5.2h-5" stroke="#E0A93A" strokeWidth="2" strokeLinecap="round" fill="none" />
      </g>

      {/* sparkles */}
      <g fill="#FFD766">
        <path d="M128 34l2.4 6 6 2.4-6 2.4-2.4 6-2.4-6-6-2.4 6-2.4z" />
        <path d="M34 22l1.8 4.6 4.6 1.8-4.6 1.8L34 34.8l-1.8-4.6-4.6-1.8 4.6-1.8z" opacity="0.9" />
      </g>
    </svg>
  );
}

/** Sky + hills band used behind the dashboard greeting. */
export function HeaderScene({ className, ...props }: SVGProps<SVGSVGElement>) {
  const uid = useId().replace(/:/g, "");
  const sky = `sky-${uid}`;

  return (
    <svg
      viewBox="0 0 1200 220"
      preserveAspectRatio="none"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <defs>
        <linearGradient id={sky} x1="0" y1="0" x2="0.2" y2="1">
          <stop offset="0" stopColor="#E8DCFF" />
          <stop offset="0.6" stopColor="#F3E9FF" />
          <stop offset="1" stopColor="#FCF7FF" />
        </linearGradient>
      </defs>
      <rect width="1200" height="220" fill={`url(#${sky})`} />
      <circle cx="1010" cy="46" r="38" fill="#FFF2B8" opacity="0.75" />
      <g fill="#FFFFFF" opacity="0.9">
        <ellipse cx="140" cy="70" rx="58" ry="26" />
        <ellipse cx="186" cy="58" rx="40" ry="30" />
        <ellipse cx="96" cy="60" rx="34" ry="22" />
        <ellipse cx="700" cy="42" rx="52" ry="22" opacity="0.65" />
        <ellipse cx="742" cy="34" rx="32" ry="24" opacity="0.65" />
        <ellipse cx="1080" cy="96" rx="46" ry="20" opacity="0.55" />
      </g>
      <path d="M0 168c120-42 190-30 300-6s220 22 330-8 210-38 320-6 190 26 250 12v60H0Z" fill="#DFF4E4" opacity="0.85" />
      <path d="M0 190c150-30 250-14 380 6s260 16 400-8 250-18 420 2v30H0Z" fill="#CDEBD6" opacity="0.7" />
      <g fill="#B9E2C9" opacity="0.8">
        <circle cx="250" cy="168" r="18" />
        <circle cx="268" cy="164" r="13" />
        <circle cx="880" cy="160" r="16" />
        <circle cx="900" cy="156" r="11" />
      </g>
    </svg>
  );
}
