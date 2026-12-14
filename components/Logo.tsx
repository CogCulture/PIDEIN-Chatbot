interface LogoProps {
  className?: string;
  size?: number;
}

// PIDEIN monogram mark — a distinct, original badge (not a reproduction of any
// real Panasonic/PIDEIN trademark), used as the chatbot's brand mark throughout
// the app (launcher, header, main menu, marketing page).
export function Logo({ className = "", size = 28 }: LogoProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" className={className} xmlns="http://www.w3.org/2000/svg">
      <rect width="28" height="28" rx="8" fill="currentColor" />
      <text x="14" y="19.5" textAnchor="middle" fontFamily="var(--font-sora), Arial, sans-serif" fontWeight="700" fontSize="14" fill="white">P</text>
    </svg>
  );
}

export function LogoWordmark({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <Logo className="text-[#0041C0]" size={32} />
      <span className="font-heading font-bold text-[17px] tracking-tight">PIDEIN</span>
    </div>
  );
}

export default Logo;
