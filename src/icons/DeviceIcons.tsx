import { useId } from 'react';
import type { SVGProps } from 'react';
import type { DeviceType } from '../parsers/types';

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number;
}

export const DEVICE_COLORS: Record<DeviceType, string> = {
  Switch: '#3b82f6',
  Firewall: '#f97316',
  Router: '#8b5cf6',
  Server: '#10b981',
  Cloud: '#06b6d4',
  Generic: '#64748b',
};

export function SwitchSvg({ size = 32, ...props }: IconProps) {
  const uid = useId();
  const topGrad = `${uid}-sw-top`;
  const frontGrad = `${uid}-sw-front`;
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" {...props}>
      <defs>
        <linearGradient id={topGrad} x1="6" y1="10" x2="42" y2="26" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#60a5fa" />
          <stop offset="100%" stopColor="#2563eb" />
        </linearGradient>
        <linearGradient id={frontGrad} x1="4" y1="24" x2="44" y2="38" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1d4ed8" />
          <stop offset="100%" stopColor="#1e3a8a" />
        </linearGradient>
      </defs>
      <path d="M9 12.5C9.4 11.6 10.2 11 11.2 11H36.8C37.8 11 38.6 11.6 39 12.5L43.5 23.5H4.5L9 12.5Z" fill={`url(#${topGrad})`} stroke="#93c5fd" strokeWidth="0.9" strokeLinejoin="round" />
      <path d="M16 15.6H26.5M23.8 13.4L26.8 15.6L23.8 17.8" stroke="#fff" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M32 19.6H21.5M24.2 17.4L21.2 19.6L24.2 21.8" stroke="#e0f2fe" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="4" y="23.5" width="40" height="13.5" rx="2.6" fill={`url(#${frontGrad})`} stroke="#60a5fa" strokeWidth="1" />
      <path d="M6 25H42" stroke="#93c5fd" strokeOpacity="0.45" strokeWidth="0.8" strokeLinecap="round" />
      {[8, 12.5, 17, 21.5, 26, 30.5].map((x) => (
        <g key={x}>
          <rect x={x} y="27.2" width="3.3" height="3.2" rx="0.6" fill="#0f172a" fillOpacity="0.75" />
          <circle cx={x + 1.65} cy="33" r="1" fill="#34d399" />
        </g>
      ))}
      <rect x="35.6" y="27" width="2.4" height="5.4" rx="0.5" fill="#0f172a" fillOpacity="0.8" stroke="#60a5fa" strokeWidth="0.5" />
      <rect x="39" y="27" width="2.4" height="5.4" rx="0.5" fill="#0f172a" fillOpacity="0.8" stroke="#60a5fa" strokeWidth="0.5" />
      <circle cx="36.8" cy="34.2" r="0.75" fill="#38bdf8" />
      <circle cx="40.2" cy="34.2" r="0.75" fill="#38bdf8" />
    </svg>
  );
}

export function FirewallSvg({ size = 32, ...props }: IconProps) {
  const uid = useId();
  const wallGrad = `${uid}-fw-wall`;
  const flameOuter = `${uid}-fw-fl1`;
  const flameInner = `${uid}-fw-fl2`;
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" {...props}>
      <defs>
        <linearGradient id={wallGrad} x1="6" y1="10" x2="42" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fb923c" />
          <stop offset="55%" stopColor="#ea580c" />
          <stop offset="100%" stopColor="#9a3412" />
        </linearGradient>
        <linearGradient id={flameOuter} x1="24" y1="5" x2="24" y2="30" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fef08a" />
          <stop offset="50%" stopColor="#fb923c" />
          <stop offset="100%" stopColor="#dc2626" />
        </linearGradient>
        <linearGradient id={flameInner} x1="24" y1="14" x2="24" y2="27" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#fde047" />
        </linearGradient>
      </defs>
      <rect x="6" y="13" width="36" height="26" rx="3.2" fill={`url(#${wallGrad})`} stroke="#fdba74" strokeWidth="1" />
      <path d="M6 21.5H42M6 30H42" stroke="#fff" strokeOpacity="0.45" strokeWidth="1.2" />
      <path d="M18 13V21.5M30 13V21.5" stroke="#fff" strokeOpacity="0.45" strokeWidth="1.2" />
      <path d="M12 21.5V30M24 21.5V30M36 21.5V30" stroke="#fff" strokeOpacity="0.45" strokeWidth="1.2" />
      <path d="M18 30V39M30 30V39" stroke="#fff" strokeOpacity="0.45" strokeWidth="1.2" />
      <ellipse cx="24" cy="27.5" rx="9" ry="3.2" fill="#431407" fillOpacity="0.35" />
      <path d="M24.2 5.5C24.2 5.5 33 12.2 33 20.2C33 25.1 29 28.8 24 28.8C19 28.8 15 25.1 15 20.2C15 16.7 17.2 13.7 18.6 12.4C18.6 14.5 19.7 15.8 20.6 16.1C20.2 12.5 22.1 8.4 24.2 5.5Z" fill={`url(#${flameOuter})`} stroke="#fff7ed" strokeWidth="1" strokeLinejoin="round" />
      <path d="M24.1 14.2C24.1 14.2 28 17.4 28 21.1C28 23.4 26.2 25.2 24 25.2C21.8 25.2 20 23.4 20 21.1C20 18.8 21.8 16.8 24.1 14.2Z" fill={`url(#${flameInner})`} />
    </svg>
  );
}

export function RouterSvg({ size = 32, ...props }: IconProps) {
  const uid = useId();
  const topGrad = `${uid}-rt-top`;
  const sideGrad = `${uid}-rt-side`;
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" {...props}>
      <defs>
        <linearGradient id={topGrad} x1="8" y1="10" x2="40" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#c4b5fd" />
          <stop offset="100%" stopColor="#7c3aed" />
        </linearGradient>
        <linearGradient id={sideGrad} x1="6" y1="20" x2="42" y2="38" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#6d28d9" />
          <stop offset="100%" stopColor="#4c1d95" />
        </linearGradient>
      </defs>
      <path d="M6 19.5V29.5C6 34.47 14.06 38.5 24 38.5C33.94 38.5 42 34.47 42 29.5V19.5H6Z" fill={`url(#${sideGrad})`} stroke="#a78bfa" strokeWidth="1" />
      <ellipse cx="24" cy="19.5" rx="18" ry="9.2" fill={`url(#${topGrad})`} stroke="#ddd6fe" strokeWidth="1.1" />
      <path d="M12.5 19.5H20.5M18 17.5L20.8 19.5L18 21.5" stroke="#fff" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M35.5 19.5H27.5M30 17.5L27.2 19.5L30 21.5" stroke="#fff" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M24 17.5V12.8M21.4 14.8L24 12.6L26.6 14.8" stroke="#f5f3ff" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M24 21.5V26.2M21.4 24.2L24 26.4L26.6 24.2" stroke="#f5f3ff" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="15" cy="33" r="1.1" fill="#34d399" />
      <circle cx="19" cy="34.2" r="1.1" fill="#38bdf8" />
    </svg>
  );
}

export function ServerSvg({ size = 32, ...props }: IconProps) {
  const uid = useId();
  const bayGrad = `${uid}-sv-bay`;
  const sideGrad = `${uid}-sv-side`;
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" {...props}>
      <defs>
        <linearGradient id={bayGrad} x1="6" y1="7" x2="42" y2="20" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#34d399" />
          <stop offset="55%" stopColor="#059669" />
          <stop offset="100%" stopColor="#047857" />
        </linearGradient>
        <linearGradient id={sideGrad} x1="6" y1="22" x2="42" y2="42" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#10b981" />
          <stop offset="100%" stopColor="#065f46" />
        </linearGradient>
      </defs>
      <rect x="6" y="7" width="36" height="10.2" rx="2.4" fill={`url(#${bayGrad})`} stroke="#6ee7b7" strokeWidth="1" />
      <circle cx="11.5" cy="12.1" r="1.6" fill="#ecfdf5" />
      <circle cx="16.3" cy="12.1" r="1.1" fill="#38bdf8" />
      <path d="M22 10.5H37M22 13.7H37" stroke="#064e3b" strokeOpacity="0.55" strokeWidth="1.8" strokeLinecap="round" />
      <rect x="6" y="19" width="36" height="10.2" rx="2.4" fill={`url(#${bayGrad})`} stroke="#6ee7b7" strokeWidth="1" />
      <circle cx="11.5" cy="24.1" r="1.6" fill="#ecfdf5" />
      <circle cx="16.3" cy="24.1" r="1.1" fill="#facc15" />
      <path d="M22 22.5H37M22 25.7H37" stroke="#064e3b" strokeOpacity="0.55" strokeWidth="1.8" strokeLinecap="round" />
      <rect x="6" y="31" width="36" height="10.2" rx="2.4" fill={`url(#${sideGrad})`} stroke="#6ee7b7" strokeWidth="1" />
      <circle cx="11.5" cy="36.1" r="1.6" fill="#a7f3d0" />
      <circle cx="16.3" cy="36.1" r="1.1" fill="#34d399" />
      <path d="M22 34.5H37M22 37.7H37" stroke="#064e3b" strokeOpacity="0.55" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function CloudSvg({ size = 32, ...props }: IconProps) {
  const uid = useId();
  const cloudGrad = `${uid}-cl-main`;
  const glossGrad = `${uid}-cl-gloss`;
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" {...props}>
      <defs>
        <linearGradient id={cloudGrad} x1="8" y1="12" x2="40" y2="38" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#67e8f9" />
          <stop offset="50%" stopColor="#06b6d4" />
          <stop offset="100%" stopColor="#0369a1" />
        </linearGradient>
        <linearGradient id={glossGrad} x1="24" y1="12" x2="24" y2="27" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d="M12.5 36H35.5C39.64 36 43 32.7 43 28.6C43 24.9 40.25 21.85 36.65 21.3C36.05 15.5 31.1 11 25.1 11C19.65 11 15.05 14.7 13.8 19.75C9.4 20.15 6 23.75 6 28.2C6 32.5 9.05 36 12.5 36Z" fill={`url(#${cloudGrad})`} stroke="#a5f3fc" strokeWidth="1.1" strokeLinejoin="round" />
      <path d="M15.2 21.5C16.2 16.9 20.2 13.6 25 13.6C29.4 13.6 33.1 16.4 34.3 20.4" stroke={`url(#${glossGrad})`} strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="24" cy="26.5" r="5.8" stroke="#ecfeff" strokeOpacity="0.7" strokeWidth="1.1" />
      <ellipse cx="24" cy="26.5" rx="2.6" ry="5.8" stroke="#ecfeff" strokeOpacity="0.65" strokeWidth="1" />
      <path d="M18.3 26.5H29.7" stroke="#ecfeff" strokeOpacity="0.7" strokeWidth="1" />
    </svg>
  );
}

export function GenericSvg({ size = 32, ...props }: IconProps) {
  const uid = useId();
  const topGrad = `${uid}-gn-top`;
  const leftGrad = `${uid}-gn-left`;
  const rightGrad = `${uid}-gn-right`;
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" {...props}>
      <defs>
        <linearGradient id={topGrad} x1="10" y1="8" x2="38" y2="22" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#cbd5e1" />
          <stop offset="100%" stopColor="#64748b" />
        </linearGradient>
        <linearGradient id={leftGrad} x1="8" y1="16" x2="24" y2="41" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#64748b" />
          <stop offset="100%" stopColor="#334155" />
        </linearGradient>
        <linearGradient id={rightGrad} x1="24" y1="16" x2="40" y2="41" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#475569" />
          <stop offset="100%" stopColor="#1e293b" />
        </linearGradient>
      </defs>
      <path d="M24 7L39.5 15.8L24 24.6L8.5 15.8L24 7Z" fill={`url(#${topGrad})`} stroke="#e2e8f0" strokeWidth="0.9" strokeLinejoin="round" />
      <path d="M8.5 15.8L24 24.6V41L8.5 32.2V15.8Z" fill={`url(#${leftGrad})`} stroke="#94a3b8" strokeWidth="0.9" strokeLinejoin="round" />
      <path d="M39.5 15.8L24 24.6V41L39.5 32.2V15.8Z" fill={`url(#${rightGrad})`} stroke="#94a3b8" strokeWidth="0.9" strokeLinejoin="round" />
      <circle cx="24" cy="15.8" r="2.8" fill="#0f172a" fillOpacity="0.45" stroke="#f8fafc" strokeWidth="1.2" />
      <circle cx="15" cy="29" r="1.5" fill="#38bdf8" />
      <circle cx="19" cy="31.2" r="1.1" fill="#34d399" />
      <path d="M28.5 27.5L35 23.8M28.5 31.3L35 27.6M28.5 35.1L35 31.4" stroke="#cbd5e1" strokeOpacity="0.55" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

export function DeviceIcon({
  type,
  customIcon,
  size = 32,
}: {
  type: DeviceType;
  customIcon?: string;
  size?: number;
}) {
  if (customIcon) {
    return <img src={customIcon} alt={type} width={size} height={size} style={{ objectFit: 'contain' }} />;
  }
  switch (type) {
    case 'Switch':
      return <SwitchSvg size={size} />;
    case 'Firewall':
      return <FirewallSvg size={size} />;
    case 'Router':
      return <RouterSvg size={size} />;
    case 'Server':
      return <ServerSvg size={size} />;
    case 'Cloud':
      return <CloudSvg size={size} />;
    default:
      return <GenericSvg size={size} />;
  }
}
