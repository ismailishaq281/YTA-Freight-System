import { Link } from 'react-router-dom';

type Props = {
  variant?: 'dark' | 'light';
  compact?: boolean;
  className?: string;
};

/**
 * YTA Freight System logo — rebuilt as inline SVG from the supplied mark.
 * - Slanted "YT" in navy, "A" in slate, mirroring the speed cue
 * - "FREIGHT SYSTEM" wordmark with thin rule and "(PVT) LTD"
 */
export default function Logo({ variant = 'dark', compact = false, className = '' }: Props) {
  const navy = variant === 'light' ? '#FFFFFF' : '#1B365D';
  const slate = variant === 'light' ? '#C8CED8' : '#636B78';
  const sub = variant === 'light' ? '#C8CED8' : '#636B78';
  const rule = variant === 'light' ? 'rgba(255,255,255,0.7)' : '#1B365D';

  return (
    <Link to="/" aria-label="YTA Freight System — Home" className={`inline-flex items-center gap-3 ${className}`}>
      <svg viewBox="0 0 170 78" width={compact ? 46 : 60} height={compact ? 46 : 60} aria-hidden="true">
        {/* Italic Y */}
        <g fontFamily="Montserrat, sans-serif" fontWeight={900} fontStyle="italic" fontSize={78}>
          <text x="-2" y="62" fill={navy}>Y</text>
          <text x="44" y="62" fill={navy}>T</text>
          <text x="96" y="62" fill={slate}>A</text>
        </g>
        {/* speed bar under T */}
        <path d="M 10 70 L 92 70" stroke={navy} strokeWidth="5" strokeLinecap="square" />
      </svg>
      {!compact && (
        <div className="leading-none">
          <div style={{ color: navy }} className="font-display font-extrabold text-[17px] tracking-[0.04em]">
            FREIGHT SYSTEM
          </div>
          <div style={{ backgroundColor: rule }} className="my-[3px] h-[1.5px] w-full" />
          <div style={{ color: sub }} className="font-display font-medium text-[10.5px] tracking-[0.3em]">
            (PVT) LTD
          </div>
        </div>
      )}
    </Link>
  );
}
