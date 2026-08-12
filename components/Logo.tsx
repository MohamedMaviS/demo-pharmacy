type Props = {
  className?: string;
  withWordmark?: boolean;
  variant?: 'horizontal' | 'icon';
};

export default function Logo({
  className = '',
  withWordmark = true,
  variant = 'horizontal',
}: Props) {
  if (variant === 'icon') {
    return <LogoMark className={className} />;
  }

  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <LogoMark className="h-9 w-9 sm:h-10 sm:w-10" />
      {withWordmark && (
        <div className="leading-tight">
          <div className="font-display text-base font-extrabold tracking-tight text-ink sm:text-lg">
            صيدلية <span className="text-brand">ديمو</span>
          </div>
          <div className="text-[10px] font-medium uppercase tracking-[0.15em] text-ink-mute">
            Demo Pharmacy
          </div>
        </div>
      )}
    </div>
  );
}

function LogoMark({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      role="img"
      aria-label="Demo Pharmacy logo"
    >
      <rect x="2" y="2" width="44" height="44" rx="12" fill="#000000" />
      {/* Medical cross / plus */}
      <rect x="20" y="11" width="8" height="26" rx="2.5" fill="white" />
      <rect x="11" y="20" width="26" height="8" rx="2.5" fill="white" />
      {/* Small accent dot */}
      <circle cx="36" cy="12" r="3" fill="#C4301C" />
    </svg>
  );
}
