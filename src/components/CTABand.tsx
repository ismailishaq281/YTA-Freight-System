import { Link } from 'react-router-dom';
import { ArrowUpRight, Phone } from 'lucide-react';

export default function CTABand() {
  return (
    <section className="relative bg-navy motion-lines text-white overflow-hidden">
      <div className="absolute inset-y-0 right-0 w-1/3 bg-amber-signal opacity-10" style={{ clipPath: 'polygon(30% 0, 100% 0, 100% 100%, 0 100%)' }} />
      <div className="max-w-7xl mx-auto px-5 py-16 relative grid md:grid-cols-[1fr_auto] gap-8 items-center">
        <div>
          <div className="eyebrow text-amber-signal mb-3">Ready to move?</div>
          <h2 className="font-display font-extrabold text-3xl md:text-4xl leading-[1.1]">
            Door-to-door freight, cleared and delivered —<br className="hidden md:block" /> get a sharp quote within 2 working hours.
          </h2>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link to="/quote" className="btn-amber">Request a Quote <ArrowUpRight size={14}/></Link>
          <a href="tel:+922134561234" className="btn-ghost"><Phone size={14}/> +92 21 3456 1234</a>
        </div>
      </div>
    </section>
  );
}
