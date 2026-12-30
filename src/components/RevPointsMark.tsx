interface RevPointsIconProps {
  className?: string;
}

export function RevPointsIcon({ className = 'w-3.5 h-3.5' }: RevPointsIconProps) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <circle cx="10" cy="10" r="8.75" stroke="currentColor" strokeWidth="1.75" />
      <path
        d="M7.25 14.25V5.75H10.6C12.1 5.75 13.05 6.55 13.05 7.95C13.05 9.15 12.25 9.95 11.05 10.12L13.35 14.25H11.45L9.4 10.35H8.85V14.25H7.25ZM8.85 8.95H10.35C11.05 8.95 11.45 8.6 11.45 7.98C11.45 7.36 11.05 7.05 10.35 7.05H8.85V8.95Z"
        fill="currentColor"
      />
    </svg>
  );
}

interface RevPointsCornerRibbonProps {
  variant?: 'hero' | 'row';
}

export function RevPointsCornerRibbon({ variant = 'row' }: RevPointsCornerRibbonProps) {
  if (variant === 'hero') {
    return (
      <div
        aria-label="Bookable with RevPoints"
        className="pointer-events-none absolute top-0 right-0 z-20 w-36 h-36 overflow-hidden"
      >
        <div className="absolute top-[24px] -right-[36px] w-[164px] rotate-45 bg-blue-600 text-white shadow-sm border-y border-blue-400/40 py-1.5 flex items-center justify-center gap-1.5 text-[11px] font-semibold tracking-wide">
          <RevPointsIcon className="w-3.5 h-3.5 text-white shrink-0" />
          <span>RevPoints</span>
        </div>
      </div>
    );
  }

  return (
    <div
      aria-label="Bookable with RevPoints"
      className="pointer-events-none absolute top-0 right-0 z-10 w-24 h-24 overflow-hidden"
    >
      <div className="absolute top-[16px] -right-[28px] w-[112px] rotate-45 bg-blue-600 text-white py-0.5 flex items-center justify-center gap-1 text-[10px] font-semibold tracking-wide shadow-xs">
        <RevPointsIcon className="w-2.5 h-2.5 text-white shrink-0" />
        <span>RevPoints</span>
      </div>
    </div>
  );
}
