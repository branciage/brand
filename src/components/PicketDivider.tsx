import { useId } from 'react';

interface PicketDividerProps {
  topColor?: string;
  bottomColor?: string;
  flip?: boolean;
}

export function PicketDivider({
  topColor = '#F7F7F6',
  bottomColor = '#EFEFEF',
  flip = false,
}: PicketDividerProps) {
  const rawId = useId();
  const patternId = `slat-seam-${rawId.replace(/[^a-zA-Z0-9_-]/g, '')}`;

  return (
    <div
      className="w-full overflow-hidden leading-none"
      style={{ backgroundColor: topColor }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1200 18"
        preserveAspectRatio="none"
        className={`block h-4 w-full sm:h-[18px] ${flip ? 'rotate-180' : ''}`}
      >
        <defs>
          <pattern id={patternId} x="0" y="0" width="80" height="18" patternUnits="userSpaceOnUse">
            <rect x="0" y="7" width="76" height="11" fill={bottomColor} />
            <rect x="0" y="13" width="80" height="5" fill={bottomColor} />
          </pattern>
        </defs>
        <rect x="0" y="0" width="1200" height="18" fill={`url(#${patternId})`} />
      </svg>
    </div>
  );
}
