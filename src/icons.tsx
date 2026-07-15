import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const base = "h-6 w-6";

export function EarIcon(p: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={base} {...p}>
      <path d="M6 9a6 6 0 1 1 12 0c0 3-2 4-3.5 5.2C13 15.5 13 17 12 18a3 3 0 0 1-5-2" />
      <path d="M10 9a2 2 0 1 1 4 0c0 1.2-1 1.6-1.8 2.4C11.5 12.2 11.5 13.4 11 14" />
    </svg>
  );
}
export function HeartIcon(p: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={base} {...p}>
      <path d="M12 20s-7-4.5-9.3-9A5.3 5.3 0 0 1 12 6a5.3 5.3 0 0 1 9.3 5C19 15.5 12 20 12 20Z" />
    </svg>
  );
}
export function WindIcon(p: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={base} {...p}>
      <path d="M3 8h11a3 3 0 1 0-3-3" />
      <path d="M3 14h15a3 3 0 1 1-3 3" />
      <path d="M3 11h7" />
    </svg>
  );
}
export function SparklesIcon(p: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={base} {...p}>
      <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2 2M16 16l2 2M6 18l2-2M16 8l2-2" />
    </svg>
  );
}
export function StarIcon(p: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={base} {...p}>
      <path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8L3.5 9.7l5.9-.9L12 3.5Z" />
    </svg>
  );
}

export const iconMap = {
  ear: EarIcon,
  heart: HeartIcon,
  wind: WindIcon,
  sparkles: SparklesIcon,
  star: StarIcon,
} as const;

export function LogoMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden>
      <defs>
        <linearGradient id="lm" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#E9899D" />
          <stop offset="1" stopColor="#B8A7E8" />
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx="12" fill="url(#lm)" />
      <text x="50%" y="55%" textAnchor="middle" dominantBaseline="middle" fontFamily="Inter, sans-serif" fontWeight="700" fontSize="20" fill="white">Х</text>
    </svg>
  );
}

export function TelegramIcon(p: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={base} {...p}>
      <path d="M9.6 15.3 9.4 19c.4 0 .6-.2.8-.4l2-1.9 4.2 3c.8.4 1.3.2 1.5-.7l2.7-12.7c.3-1.1-.4-1.6-1.2-1.3L3.5 10.4c-1.1.4-1.1 1-.2 1.3l4.4 1.4L18 6.7c.5-.3.9-.1.5.2L9.6 15.3Z" />
    </svg>
  );
}
export function WhatsappIcon(p: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={base} {...p}>
      <path d="M12 2a10 10 0 0 0-8.7 15L2 22l5.2-1.3A10 10 0 1 0 12 2Zm5.6 14.3c-.2.6-1.3 1.2-1.8 1.3-.5.1-1.1.1-1.8-.1a10 10 0 0 1-5-4.4c-1-1.6-1.1-3 .1-4.2.3-.3.6-.3.8-.3h.6c.2 0 .4 0 .6.5.2.5.7 1.7.8 1.8.1.2.1.3 0 .5-.1.2-.2.4-.4.6-.2.2-.4.4-.2.7.2.4.9 1.4 1.9 2.3 1.3 1.1 2.3 1.4 2.6 1.6.4.2.6.1.8-.1.2-.2.9-1 1.1-1.4.2-.4.4-.3.7-.2.3.1 1.8.9 2.1 1 .3.2.5.2.6.4 0 .2 0 .8-.1 1.4Z" />
    </svg>
  );
}
export function MailIcon(p: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={base} {...p}>
      <rect x="3" y="5" width="18" height="14" rx="3" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}
export function PhoneIcon(p: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={base} {...p}>
      <path d="M4 5c0-1 .8-2 2-2h2l2 5-2 1a11 11 0 0 0 5 5l1-2 5 2v2c0 1.2-1 2-2 2A16 16 0 0 1 4 5Z" />
    </svg>
  );
}
export function MenuIcon(p: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" className={base} {...p}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}
export function CloseIcon(p: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" className={base} {...p}>
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}
export function ArrowRight(p: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={base} {...p}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}