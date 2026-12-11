"use client";

import Image from "next/image";
import { useId, type SVGProps } from "react";
import poniImage from "../../public/characters/poni.png";

/** Maskot Poni: karakter utama Simponi. */
export function PoniMascot({
  className,
  priority = false,
}: {
  className?: string;
  priority?: boolean;
}) {
  return (
    <Image
      src={poniImage}
      alt="Poni, maskot Simponi"
      priority={priority}
      sizes="(max-width: 640px) 200px, 320px"
      className={`h-auto ${className ?? ""}`}
    />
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
