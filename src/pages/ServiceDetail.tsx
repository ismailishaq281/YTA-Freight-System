import { Link, Navigate, useParams } from 'react-router-dom';
import PageHero from '../components/PageHero';
import CTABand from '../components/CTABand';
import { getService, SERVICES } from '../data/services';
import { CheckCircle2, ArrowUpRight, Phone } from 'lucide-react';
import { useState } from 'react';

export default function ServiceDetail() {
  const { slug } = useParams();
  const svc = getService(slug);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  if (!svc) return <Navigate to="/services" replace />;
  const I = svc.icon;
  const related = SERVICES.filter(s => s.slug !== svc.slug).slice(0, 3);

  return (
    <>
      <PageHero
        eyebrow="Service"
        title={svc.title}
        subtitle={svc.short}
        crumbs={[{ to: '/services', label: 'Services' }, { label: svc.title }]}
      />

      {/* Intro + inline quote */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-5 grid md:grid-cols-12 gap-10">
          <div className="md:col-span-7">
            <div className="w-14 h-14 bg-navy-deep text-amber-signal flex items-center justify-center mb-6" style={{ clipPath: 'polygon(10% 0, 100% 0, 90% 100%, 0 100%)' }}>
              <I size={24}/>
            </div>
            <p className="text-lg text-navy-deep leading-relaxed">{svc.intro}</p>
            <h3 className="font-display font-extrabold text-2xl text-navy-deep mt-10 mb-4">What’s included</h3>
            <ul className="grid sm:grid-cols-2 gap-3">
              {svc.features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-navy-deep">
                  <CheckCircle2 className="text-amber-signal mt-0.5 shrink-0" size={18}/> {f}
                </li>
              ))}
            </ul>
          </div>

          {/* Side card */}
          <aside className="md:col-span-5">
            <div className="sticky top-32 bg-grey-bg border border-grey-line p-7">
              <div className="eyebrow text-navy">Enquire about {svc.title}</div>
              <div className="font-display font-extrabold text-xl text-navy-deep mt-1">Talk to a {svc.title.toLowerCase()} specialist</div>
              <p className="text-sm text-slate-brand mt-2">Share your origin, destination and cargo — we’ll come back with a sharp, all-in rate.</p>
              <Link to="/quote" className="btn-amber mt-5 w-full justify-center">Request a Quote <ArrowUpRight size={14}/></Link>
              <a href="tel:+922134561234" className="btn-dark mt-3 w-full justify-center"><Phone size={14}/> +92 21 3456 1234</a>
              <div className="mt-5 pt-5 border-t border-grey-line text-xs text-slate-brand">Working hours: Mon–Sat, 09:00 – 18:00 PKT.<br/>Emergency ops line: 24/7.</div>
            </div>
          </aside>
        </div>
      </section>

      {/* Process */}
      <section className="py-16 bg-grey-bg">
        <div className="max-w-7xl mx-auto px-5">
          <div className="eyebrow text-navy">How it works</div>
          <h2 className="section-title mt-2 mb-10">Our {svc.title.toLowerCase()} process</h2>
          <div className="grid md:grid-cols-5 gap-5">
            {svc.process.map((p, i) => (
              <div key={p.step} className="relative bg-white border border-grey-line p-5">
                <div className="text-amber-signal font-display font-extrabold text-sm">0{i+1}</div>
                <div className="font-display font-extrabold text-navy-deep mt-1">{p.step}</div>
                <p className="text-sm text-slate-brand mt-2 leading-relaxed">{p.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-5 grid md:grid-cols-12 gap-10">
          <div className="md:col-span-4">
            <div className="eyebrow text-navy">FAQ</div>
            <h2 className="section-title mt-2">Questions we get asked.</h2>
            <p className="section-sub mt-4">Not what you’re looking for? Call our ops room or drop us an enquiry — real humans answer.</p>
          </div>
          <div className="md:col-span-8 border-t border-grey-line">
            {svc.faq.map((q, i) => {
              const open = openFaq === i;
              return (
                <div key={q.q} className="border-b border-grey-line">
                  <button onClick={() => setOpenFaq(open ? null : i)} className="w-full py-5 flex items-start justify-between gap-5 text-left">
                    <span className="font-display font-bold text-navy-deep text-lg">{q.q}</span>
                    <span className={`text-amber-signal text-2xl transition ${open ? 'rotate-45' : ''}`}>+</span>
                  </button>
                  {open && <p className="pb-5 text-slate-brand leading-relaxed">{q.a}</p>}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Related */}
      <section className="py-16 bg-grey-bg">
        <div className="max-w-7xl mx-auto px-5">
          <div className="eyebrow text-navy">Related services</div>
          <h2 className="section-title mt-2 mb-8">Explore more of what we do</h2>
          <div className="grid md:grid-cols-3 gap-5">
            {related.map((r) => {
              const RI = r.icon;
              return (
                <Link key={r.slug} to={`/services/${r.slug}`} className="bg-white border border-grey-line p-6 card-lift group">
                  <RI className="text-navy group-hover:text-amber-hot" size={22}/>
                  <div className="mt-4 font-display font-extrabold text-navy-deep">{r.title}</div>
                  <p className="text-sm text-slate-brand mt-1">{r.short}</p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <CTABand />
    </>
  );
}
