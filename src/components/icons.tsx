import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

function base(props: IconProps) {
  return {
    width: 24,
    height: 24,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.9,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
    ...props,
  };
}

export function IconHome(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M4.6 10.4 12 4.2l7.4 6.2V19a1.4 1.4 0 0 1-1.4 1.4h-3.2v-5.1H9.2v5.1H6a1.4 1.4 0 0 1-1.4-1.4z" />
    </svg>
  );
}

export function IconTarget(props: IconProps) {
  return (
    <svg {...base(props)}>
      <circle cx="12" cy="12" r="8.4" />
      <circle cx="12" cy="12" r="4.6" />
      <circle cx="12" cy="12" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function IconHistory(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M3.6 12a8.4 8.4 0 1 0 2.6-6.1" />
      <path d="M3.4 4.6v4.6h4.6" />
      <path d="M12 7.8V12l2.9 1.8" />
    </svg>
  );
}

export function IconUser(props: IconProps) {
  return (
    <svg {...base(props)}>
      <circle cx="12" cy="8.3" r="3.6" />
      <path d="M4.9 19.6c.7-3.4 3.5-5.4 7.1-5.4s6.4 2 7.1 5.4" />
    </svg>
  );
}

export function IconGear(props: IconProps) {
  return (
    <svg {...base(props)}>
      <circle cx="12" cy="12" r="2.9" />
      <path d="M19.4 14.2a7.7 7.7 0 0 0 0-4.4l1.5-1.1-1.8-3.1-1.9.7a7.7 7.7 0 0 0-3.8-2.2L13.1 2H10l-.3 2.1a7.7 7.7 0 0 0-3.8 2.2l-1.9-.7-1.8 3.1 1.5 1.1a7.7 7.7 0 0 0 0 4.4l-1.5 1.1 1.8 3.1 1.9-.7a7.7 7.7 0 0 0 3.8 2.2l.3 2.1h3.1l.3-2.1a7.7 7.7 0 0 0 3.8-2.2l1.9.7 1.8-3.1z" />
    </svg>
  );
}

export function IconWallet(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M3.6 8.4A2.4 2.4 0 0 1 6 6h11.3a2.1 2.1 0 0 1 2.1 2.1v.3" />
      <rect x="3.6" y="8.4" width="16.8" height="10.6" rx="2.4" />
      <path d="M16.2 13.1h.9" strokeWidth="2.4" />
    </svg>
  );
}

export function IconCalendar(props: IconProps) {
  return (
    <svg {...base(props)}>
      <rect x="3.8" y="5.4" width="16.4" height="14.4" rx="2.6" />
      <path d="M3.8 10h16.4M8.4 3.6v3.4M15.6 3.6v3.4" />
      <path d="M7.6 13.6h2.2M14.2 13.6h2.2M7.6 16.8h2.2M14.2 16.8h2.2" strokeWidth="1.7" />
    </svg>
  );
}

export function IconBell(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M6.4 10.2a5.6 5.6 0 0 1 11.2 0c0 3.4.9 4.9 1.5 5.6.4.5 0 1.2-.6 1.2H5.5c-.6 0-1-.7-.6-1.2.6-.7 1.5-2.2 1.5-5.6Z" />
      <path d="M9.9 19.8a2.4 2.4 0 0 0 4.2 0" />
    </svg>
  );
}

export function IconPlus(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M12 5.6v12.8M5.6 12h12.8" strokeWidth="2.3" />
    </svg>
  );
}

export function IconArrowUp(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M12 19V5.6M6.2 11.4 12 5.5l5.8 5.9" />
    </svg>
  );
}

export function IconArrowDown(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M12 5v13.4M17.8 12.6 12 18.5l-5.8-5.9" />
    </svg>
  );
}

export function IconArrowRight(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M5 12h13.4M12.6 6.2 18.5 12l-5.9 5.8" />
    </svg>
  );
}

export function IconChevronRight(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M9.6 5.6 16 12l-6.4 6.4" />
    </svg>
  );
}

export function IconClose(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M6.4 6.4 17.6 17.6M17.6 6.4 6.4 17.6" strokeWidth="2.2" />
    </svg>
  );
}

export function IconCheck(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M5 12.8 9.8 17.6 19 6.8" strokeWidth="2.3" />
    </svg>
  );
}

export function IconChevronDown(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M5.8 9.2 12 15.4l6.2-6.2" />
    </svg>
  );
}

export function IconSparkle(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M12 3.4l1.9 5.1 5.1 1.9-5.1 1.9L12 17.4l-1.9-5.1L5 10.4l5.1-1.9z" />
    </svg>
  );
}

export function IconLock(props: IconProps) {
  return (
    <svg {...base(props)}>
      <rect x="4.6" y="10.4" width="14.8" height="9.8" rx="2.6" />
      <path d="M8.4 10.4V8a3.6 3.6 0 0 1 7.2 0v2.4" />
      <circle cx="12" cy="15.2" r="1.2" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function IconMail(props: IconProps) {
  return (
    <svg {...base(props)}>
      <rect x="3.4" y="5.6" width="17.2" height="12.8" rx="2.6" />
      <path d="m4.6 7.6 7.4 5.2 7.4-5.2" />
    </svg>
  );
}

export function IconEye(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M2.8 12S6 6.4 12 6.4 21.2 12 21.2 12 18 17.6 12 17.6 2.8 12 2.8 12Z" />
      <circle cx="12" cy="12" r="2.9" />
    </svg>
  );
}

export function IconEyeOff(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M4 4.6 20 19.4" />
      <path d="M9.5 6.9A9.6 9.6 0 0 1 12 6.4c6 0 9.2 5.6 9.2 5.6a17 17 0 0 1-2.6 3.4" />
      <path d="M6.4 8.5A16.6 16.6 0 0 0 2.8 12s3.2 5.6 9.2 5.6a8.9 8.9 0 0 0 3.3-.6" />
      <path d="M10 10.2a2.9 2.9 0 0 0 4 4" />
    </svg>
  );
}

export function IconLogout(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M14.4 4.6H7.2A2.2 2.2 0 0 0 5 6.8v10.4a2.2 2.2 0 0 0 2.2 2.2h7.2" />
      <path d="M17.6 8.6 21 12l-3.4 3.4M21 12h-9.4" />
    </svg>
  );
}

export function IconPig(props: IconProps) {
  return (
    <svg {...base(props)}>
      <ellipse cx="11.4" cy="13" rx="7.4" ry="5.8" />
      <path d="M4.4 10.4C4 8.2 5.6 6.6 7.4 7.2" />
      <ellipse cx="17.4" cy="12" rx="1.9" ry="1.5" />
      <circle cx="17.9" cy="11.6" r=".5" fill="currentColor" stroke="none" />
      <circle cx="8.8" cy="11.6" r=".6" fill="currentColor" stroke="none" />
      <path d="M9.6 19v1.6M14 19v1.6" />
    </svg>
  );
}

export function IconEdit(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M4.4 19.6h3.9L19 8.9a2.3 2.3 0 0 0-3.2-3.2L5.1 16.4z" />
      <path d="m14.6 7 2.8 2.8" />
    </svg>
  );
}

export function IconTrend(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M4 16.5 9.2 11l3.2 3.2L20 6.8" />
      <path d="M15.4 6.8H20v4.6" />
    </svg>
  );
}

export function IconTrash(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M4.4 6.9h15.2" />
      <path d="M9.4 6.9V5.3a1.5 1.5 0 0 1 1.5-1.5h2.2a1.5 1.5 0 0 1 1.5 1.5v1.6" />
      <path d="m6.6 6.9.8 11.3a1.9 1.9 0 0 0 1.9 1.8h5.4a1.9 1.9 0 0 0 1.9-1.8l.8-11.3" />
      <path d="M10.4 10.8v5.2M13.6 10.8v5.2" />
    </svg>
  );
}
