import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

type Crumb = { to?: string; label: string };
type Props = { eyebrow: string; title: string; subtitle?: string; crumbs?: Crumb[] };

export default function PageHero({ eyebrow, title, subtitle, crumbs = [] }: Props) {
  return (
    <section className="relative bg-navy-deep text-white overflow-hidden">
      <div className="absolute inset-0 grid-lines opacity-60" />
      <div className="absolute inset-0 motion-lines" />
      <div className="absolute -right-20 top-0 h-full w-1/2 bg-navy" style={{ clipPath: 'polygon(20% 0, 100% 0, 100% 100%, 0 100%)' }} />
      <div className="relative max-w-7xl mx-auto px-5 pt-16 pb-24">
        {crumbs.length > 0 && (
          <div className="flex items-center gap-1 text-xs text-white/50 mb-4">
            <Link to="/" className="hover:text-amber-signal">Home</Link>
            {crumbs.map((c, i) => (
              <span key={i} className="flex items-center gap-1">
                <ChevronRight size={12} />
                {c.to ? <Link to={c.to} className="hover:text-amber-signal">{c.label}</Link> : <span className="text-white/80">{c.label}</span>}
              </span>
            ))}
          </div>
        )}
        <div className="eyebrow text-amber-signal mb-3">{eyebrow}</div>
        <h1 className="font-display font-extrabold text-4xl md:text-5xl lg:text-6xl leading-[1.05] max-w-3xl">{title}</h1>
        {subtitle && <p className="mt-5 text-white/70 text-lg max-w-2xl">{subtitle}</p>}
      </div>
      {/* Angled bottom edge */}
      <div className="absolute bottom-0 inset-x-0 h-10 bg-white" style={{ clipPath: 'polygon(0 100%, 100% 20%, 100% 100%)' }} />
    </section>
  );
}
