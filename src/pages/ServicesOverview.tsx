import PageHero from '../components/PageHero';
import CTABand from '../components/CTABand';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../data/services';

export default function ServicesOverview() {
  return (
    <>
      <PageHero
        eyebrow="Our services"
        title="One partner for every leg of your supply chain."
        subtitle="Air, sea, land, customs, warehousing and project cargo — priced transparently, operated in-house, backed by a named operator from quote to delivery."
        crumbs={[{ label: 'Services' }]}
      />

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-5 grid md:grid-cols-2 gap-6">
          {SERVICES.map((s) => {
            const I = s.icon;
            return (
              <Link key={s.slug} to={`/services/${s.slug}`} className="group bg-grey-bg hover:bg-white border border-grey-line p-8 card-lift relative">
                <div className="flex items-start justify-between">
                  <div className="w-14 h-14 bg-white border border-grey-line flex items-center justify-center text-navy group-hover:bg-amber-signal group-hover:text-navy-deep transition">
                    <I size={24} />
                  </div>
                  <ArrowUpRight size={20} className="text-navy group-hover:text-amber-hot" />
                </div>
                <div className="mt-5 font-display font-extrabold text-2xl text-navy-deep">{s.title}</div>
                <p className="mt-2 text-slate-brand leading-relaxed">{s.short}</p>
                <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-1 text-sm text-navy-deep">
                  {s.features.slice(0, 4).map((f) => <li key={f} className="flex items-start gap-2"><span className="text-amber-signal mt-1">▪</span>{f}</li>)}
                </ul>
              </Link>
            );
          })}
        </div>
      </section>

      <CTABand />
    </>
  );
}
