import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { ArrowUpRight, ArrowRight, ShieldCheck, Clock3, Globe2, Headphones, PackageSearch, TrendingUp, CheckCircle2, Quote } from 'lucide-react';
import { SERVICES } from '../data/services';
import CTABand from '../components/CTABand';

type Testimonial = { id: number; author: string; role: string; company: string; quote: string; rating: number };

export default function Home() {
  const [tracking, setTracking] = useState('');
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);

  useEffect(() => {
    fetch('/api/testimonials').then(r => r.json()).then(setTestimonials).catch(() => {});
  }, []);

  const stats = [
    { v: '18+', l: 'Years in freight' },
    { v: '120+', l: 'Countries served' },
    { v: '45k', l: 'Shipments / year' },
    { v: '98.7%', l: 'On-time delivery' },
  ];

  const pillars = [
    { icon: ShieldCheck, t: 'Regulated & licensed', d: 'PIFFA, FIATA, IATA cargo agent and licensed WeBOC/PSW broker in Pakistan.' },
    { icon: Clock3, t: 'Quote in 2 hours', d: 'Real rates from real carriers, not round-robin bots. Working day cut-off is 17:00.' },
    { icon: Globe2, t: 'Owned overseas desks', d: 'In-house or vetted agents in Dubai, Jebel Ali, Singapore, Hamburg and NY.' },
    { icon: Headphones, t: '24/7 ops room', d: 'A real human picks up when your container is late — ask our customers.' },
  ];

  const industries = [
    { t: 'Textile & Apparel', d: 'FOB, FCA and DDP shipments for Pakistan’s largest export industry.' },
    { t: 'Pharmaceuticals', d: 'CEIV-aligned agents, temperature control and regulatory escorting.' },
    { t: 'Automotive', d: 'JIT inbound, CKD parts and after-market spare distribution.' },
    { t: 'Agri & Perishables', d: 'Reefer sea, cool-chain air and halal-meat compliant handling.' },
    { t: 'Retail & E-com', d: 'Cross-border parcel, FBA prep and Marketplace fulfilment.' },
    { t: 'Oil, Gas & Projects', d: 'Breakbulk, ODC, hazardous Classes 2–9 and turnkey moves.' },
  ];

  return (
    <>
      {/* ---------- HERO ---------- */}
      <section className="relative bg-navy-deep text-white hero-clip overflow-hidden">
        <div className="absolute inset-0 motion-lines" />
        <div className="absolute inset-0 grid-lines opacity-40" />
        <div className="absolute inset-y-0 right-0 w-[55%] bg-navy" style={{ clipPath: 'polygon(18% 0, 100% 0, 100% 100%, 0 100%)' }} />
        {/* Decorative speed arrows */}
        <svg className="absolute right-6 top-20 opacity-30 hidden md:block" width="420" height="320" viewBox="0 0 420 320" fill="none">
          <g stroke="#F2A900" strokeWidth="1.2">
            <path d="M20 80 L380 20" />
            <path d="M20 160 L380 100" />
            <path d="M20 240 L380 180" />
            <path d="M20 310 L380 260" />
          </g>
          <g className="dash" stroke="#F2A900" strokeWidth="2" fill="none">
            <path d="M0 120 Q 200 20 420 60" />
          </g>
        </svg>

        <div className="relative max-w-7xl mx-auto px-5 pt-20 pb-32 md:pt-28 md:pb-40 grid md:grid-cols-12 gap-10 items-center">
          <div className="md:col-span-7 rise">
            <div className="eyebrow text-amber-signal mb-4">Pakistan · Freight Forwarding · NVOCC</div>
            <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl leading-[1.02] tracking-tight">
              Freight moved with <span className="text-amber-signal">precision</span>,<br />
              cleared with <span className="relative inline-block">confidence<span className="absolute left-0 right-0 bottom-1 h-[6px] bg-amber-signal/40 -z-0" /></span>.
            </h1>
            <p className="mt-6 text-white/75 text-lg max-w-xl">
              From Karachi port to a factory floor in Frankfurt. YTA Freight System combines
              in-house customs brokerage, owned warehousing and a 120-country agent network
              to move your cargo on schedule — every schedule.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/quote" className="btn-amber">Request a Quote <ArrowUpRight size={14}/></Link>
              <Link to="/services" className="btn-ghost">Explore services <ArrowRight size={14}/></Link>
            </div>

            {/* Trust chips */}
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-white/50 uppercase tracking-[0.18em] font-display">
              <span>PIFFA</span><span>•</span><span>FIATA</span><span>•</span><span>IATA Cargo</span><span>•</span><span>WeBOC · PSW</span>
            </div>
          </div>

          {/* Quick-track card */}
          <div className="md:col-span-5 rise" style={{ animationDelay: '0.1s' }}>
            <div className="bg-white text-navy-deep p-6 md:p-7 shadow-2xl relative" style={{ clipPath: 'polygon(0 0, 100% 0, 100% 94%, 4% 100%)' }}>
              <div className="eyebrow text-navy">Track your shipment</div>
              <div className="font-display font-extrabold text-2xl mt-1">Where is my cargo?</div>
              <p className="text-slate-brand text-sm mt-1">Enter your YTA tracking number or BL/AWB.</p>
              <form onSubmit={(e)=>{e.preventDefault(); window.location.href = `/track?no=${encodeURIComponent(tracking)}`;}} className="mt-4 flex">
                <input value={tracking} onChange={e=>setTracking(e.target.value)} placeholder="e.g. YTA-2611-00421" className="flex-1 border border-grey-line bg-grey-bg px-4 py-3 text-sm focus:bg-white" />
                <button className="bg-navy-deep text-white px-5"><PackageSearch size={18}/></button>
              </form>
              <div className="mt-4 grid grid-cols-3 gap-2">
                {[ 'YTA-2611-00421','YTA-2611-00388','YTA-2611-00142'].map(n => (
                  <button key={n} onClick={()=>setTracking(n)} className="text-[11px] font-mono bg-grey-bg hover:bg-amber-signal/20 py-2 border border-grey-line">{n}</button>
                ))}
              </div>
              <div className="mt-5 pt-5 border-t border-grey-line grid grid-cols-3 text-center">
                <div>
                  <div className="font-display font-extrabold text-xl text-navy">24/7</div>
                  <div className="text-[10px] uppercase tracking-[0.15em] text-slate-brand">Ops</div>
                </div>
                <div className="border-x border-grey-line">
                  <div className="font-display font-extrabold text-xl text-navy">2h</div>
                  <div className="text-[10px] uppercase tracking-[0.15em] text-slate-brand">Quote</div>
                </div>
                <div>
                  <div className="font-display font-extrabold text-xl text-navy">120+</div>
                  <div className="text-[10px] uppercase tracking-[0.15em] text-slate-brand">Countries</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- STATS BAR ---------- */}
      <section className="bg-amber-signal text-navy-deep">
        <div className="max-w-7xl mx-auto px-5 py-6 grid grid-cols-2 md:grid-cols-4 divide-x divide-navy-deep/20">
          {stats.map((s) => (
            <div key={s.l} className="px-6 text-center md:text-left">
              <div className="font-display font-extrabold text-3xl md:text-4xl">{s.v}</div>
              <div className="text-[11px] uppercase tracking-[0.18em] font-semibold">{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- SERVICES ---------- */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-5">
          <div className="flex items-end justify-between flex-wrap gap-6 mb-12">
            <div>
              <div className="eyebrow text-navy">What we do</div>
              <h2 className="section-title mt-2">End-to-end freight,<br /> under one accountable roof.</h2>
            </div>
            <p className="section-sub">Air, sea, land, customs, warehousing and project cargo — managed by in-house teams, not sub-contractors.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {SERVICES.map((s) => {
              const I = s.icon;
              return (
                <Link key={s.slug} to={`/services/${s.slug}`} className="card-lift bg-white border border-grey-line p-7 group relative">
                  <div className="w-12 h-12 bg-grey-bg flex items-center justify-center text-navy group-hover:bg-amber-signal group-hover:text-navy-deep transition">
                    <I size={22} />
                  </div>
                  <div className="mt-5 font-display font-extrabold text-xl text-navy-deep">{s.title}</div>
                  <p className="mt-2 text-slate-brand text-sm leading-relaxed">{s.short}</p>
                  <div className="mt-5 inline-flex items-center gap-1 text-[12px] uppercase tracking-[0.12em] font-display font-bold text-navy group-hover:text-amber-hot">
                    Explore <ArrowUpRight size={14} />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---------- WHY YTA ---------- */}
      <section className="relative bg-grey-bg py-20">
        <div className="absolute inset-x-0 -top-1 h-10 bg-white" style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 30%)' }} />
        <div className="max-w-7xl mx-auto px-5">
          <div className="grid md:grid-cols-12 gap-10">
            <div className="md:col-span-4">
              <div className="eyebrow text-navy">Why YTA</div>
              <h2 className="section-title mt-2">We ship like it’s our own cargo.</h2>
              <p className="section-sub mt-4">
                Founded in 2008 in Karachi by a team of ex-airline and shipping-line operators, YTA
                was built on one idea: a freight forwarder should be judged by what happens when things
                go wrong — not when they go right.
              </p>
              <Link to="/about" className="btn-dark mt-6">Our story <ArrowUpRight size={14}/></Link>
            </div>
            <div className="md:col-span-8 grid sm:grid-cols-2 gap-5">
              {pillars.map((p) => {
                const I = p.icon;
                return (
                  <div key={p.t} className="bg-white border border-grey-line p-6 card-lift">
                    <I className="text-amber-signal" size={26} />
                    <div className="mt-4 font-display font-extrabold text-lg text-navy-deep">{p.t}</div>
                    <p className="text-slate-brand text-sm mt-1 leading-relaxed">{p.d}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ---------- INDUSTRIES ---------- */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-5">
          <div className="flex items-end justify-between flex-wrap gap-6 mb-12">
            <div>
              <div className="eyebrow text-navy">Industries</div>
              <h2 className="section-title mt-2">Deep expertise in Pakistan’s export engine.</h2>
            </div>
            <Link to="/industries" className="btn-dark">All industries <ArrowUpRight size={14}/></Link>
          </div>
          <div className="grid md:grid-cols-3 gap-[1px] bg-grey-line">
            {industries.map((i) => (
              <div key={i.t} className="bg-white p-7 hover:bg-grey-bg transition group relative">
                <div className="font-display font-extrabold text-xl text-navy-deep">{i.t}</div>
                <p className="mt-2 text-slate-brand text-sm leading-relaxed">{i.d}</p>
                <div className="absolute top-0 right-0 w-6 h-6 bg-amber-signal opacity-0 group-hover:opacity-100 transition" style={{ clipPath: 'polygon(100% 0, 0 0, 100% 100%)' }} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- GLOBAL NETWORK ---------- */}
      <section className="relative bg-navy-deep text-white py-24 overflow-hidden">
        <div className="absolute inset-0 motion-lines" />
        <div className="max-w-7xl mx-auto px-5 grid md:grid-cols-12 gap-10 items-center">
          <div className="md:col-span-5">
            <div className="eyebrow text-amber-signal">Global network</div>
            <h2 className="font-display font-extrabold text-3xl md:text-4xl leading-[1.1] mt-3">
              Trade lanes out of Pakistan, operated by people on the ground.
            </h2>
            <p className="mt-5 text-white/70">
              Direct airfreight to 90+ airports, contracted sea allocations on 12 carriers and partner
              desks in the Gulf, Europe, US and Far East — we know the customs rhythm of every lane
              we sell.
            </p>
            <div className="mt-6 grid grid-cols-2 gap-5">
              {[
                { k: 'Hubs', v: 'KHI · LHE · ISB · DXB' },
                { k: 'Ports', v: 'KICT, SAPT, QICT, PICT' },
                { k: 'Lanes', v: 'ME, EU, US, FE, CIS' },
                { k: 'Partners', v: 'FIATA & WCA network' },
              ].map((x)=>(
                <div key={x.k} className="border border-white/10 p-4">
                  <div className="eyebrow text-amber-signal">{x.k}</div>
                  <div className="mt-1 font-display font-bold">{x.v}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Simple SVG map with arcs */}
          <div className="md:col-span-7">
            <div className="relative bg-navy p-5 border border-white/10">
              <svg viewBox="0 0 800 420" className="w-full h-auto">
                <defs>
                  <pattern id="dots" width="8" height="8" patternUnits="userSpaceOnUse">
                    <circle cx="1" cy="1" r="1" fill="#ffffff22" />
                  </pattern>
                </defs>
                <rect width="800" height="420" fill="url(#dots)" />
                {/* Karachi hub */}
                <g>
                  <circle cx="520" cy="215" r="7" fill="#F2A900" />
                  <circle cx="520" cy="215" r="14" fill="none" stroke="#F2A900" strokeOpacity="0.6" />
                  <text x="535" y="219" fill="#F2A900" fontFamily="Montserrat" fontWeight="700" fontSize="13">KHI</text>
                </g>
                {[
                  {x: 580, y: 230, l: 'DXB'}, {x: 390, y: 170, l: 'FRA'}, {x: 350, y: 155, l: 'LHR'},
                  {x: 220, y: 200, l: 'JFK'}, {x: 690, y: 240, l: 'HKG'}, {x: 640, y: 230, l: 'SIN'},
                  {x: 460, y: 190, l: 'IST'}, {x: 730, y: 215, l: 'SHA'}
                ].map((p)=>(
                  <g key={p.l}>
                    <path d={`M 520 215 Q ${(520+p.x)/2} ${(215+p.y)/2 - 40} ${p.x} ${p.y}`} stroke="#F2A900" strokeWidth="1.2" fill="none" className="dash" opacity="0.9" />
                    <circle cx={p.x} cy={p.y} r="4" fill="#ffffff" />
                    <text x={p.x+7} y={p.y+4} fill="#ffffff" fontFamily="Montserrat" fontSize="10" fontWeight="600">{p.l}</text>
                  </g>
                ))}
              </svg>
              <div className="text-[10px] uppercase tracking-[0.2em] text-white/40 absolute bottom-3 right-5">Representative trade lanes</div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- TESTIMONIALS ---------- */}
      <section className="py-20 bg-grey-bg">
        <div className="max-w-7xl mx-auto px-5">
          <div className="flex items-end justify-between flex-wrap gap-6 mb-12">
            <div>
              <div className="eyebrow text-navy">Client words</div>
              <h2 className="section-title mt-2">We let our customers do the pitching.</h2>
            </div>
            <div className="flex items-center gap-2 text-navy-deep">
              <TrendingUp size={18} className="text-amber-signal"/>
              <div className="font-display font-bold">4.9 / 5 · 348 verified reviews</div>
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {testimonials.length === 0 && [1,2,3].map((i)=> (
              <div key={i} className="bg-white border border-grey-line p-6 h-56 animate-pulse" />
            ))}
            {testimonials.slice(0, 3).map((t) => (
              <div key={t.id} className="bg-white border border-grey-line p-7 relative">
                <Quote size={28} className="text-amber-signal"/>
                <p className="mt-4 text-navy-deep leading-relaxed">“{t.quote}”</p>
                <div className="mt-5 pt-5 border-t border-grey-line">
                  <div className="font-display font-bold text-navy-deep">{t.author}</div>
                  <div className="text-xs text-slate-brand">{t.role} · {t.company}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- PROMISES ---------- */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-5 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <div className="eyebrow text-navy">Our promise</div>
            <h2 className="section-title mt-2">If we book it, we own it.</h2>
            <p className="section-sub mt-4">Every YTA shipment has a single named operator responsible from pickup to delivery. No handovers between shifts, no “I’ll check and get back to you”.</p>
            <ul className="mt-6 space-y-3">
              {[
                'Named operator per shipment, reachable on WhatsApp.',
                'Milestone email at every leg change — or we credit a service fee.',
                'Dispute? Escalation to our COO within 4 working hours.',
                'Transparent all-in pricing — no “misc” line items.'
              ].map((x,i)=> (
                <li key={i} className="flex items-start gap-3"><CheckCircle2 className="text-amber-signal mt-0.5" size={20}/><span className="text-navy-deep">{x}</span></li>
              ))}
            </ul>
          </div>
          <div className="relative">
            <div className="bg-navy-deep text-white p-8 motion-lines" style={{ clipPath: 'polygon(0 4%, 100% 0, 100% 96%, 0 100%)' }}>
              <div className="eyebrow text-amber-signal">Service metric · Oct 2026</div>
              <div className="mt-4 grid grid-cols-2 gap-6">
                <div><div className="font-display font-extrabold text-4xl text-amber-signal">98.7%</div><div className="text-sm text-white/70 mt-1">On-time first mile</div></div>
                <div><div className="font-display font-extrabold text-4xl text-amber-signal">1.9h</div><div className="text-sm text-white/70 mt-1">Avg. quote turnaround</div></div>
                <div><div className="font-display font-extrabold text-4xl text-amber-signal">0.21%</div><div className="text-sm text-white/70 mt-1">Cargo claims ratio</div></div>
                <div><div className="font-display font-extrabold text-4xl text-amber-signal">4.9</div><div className="text-sm text-white/70 mt-1">CSAT (of 5.0)</div></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTABand />
    </>
  );
}
