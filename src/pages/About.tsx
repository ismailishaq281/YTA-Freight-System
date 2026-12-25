import PageHero from '../components/PageHero';
import CTABand from '../components/CTABand';
import { CheckCircle2, Target, Compass, Award, Users, Building2 } from 'lucide-react';

export default function About() {
  const timeline = [
    { y: '2008', t: 'Founded in Karachi', d: 'YTA opens as a 3-person customs brokerage on M.R. Kayani Road.' },
    { y: '2011', t: 'IATA cargo agent', d: 'Becomes an IATA accredited cargo agent, launches scheduled consolidations to DXB.' },
    { y: '2014', t: 'PIFFA & FIATA', d: 'Joins PIFFA and the FIATA worldwide freight-forwarder federation.' },
    { y: '2017', t: 'NVOCC & HBL', d: 'Starts issuing its own house bills of lading as an NVOCC operator.' },
    { y: '2020', t: 'Bonded warehousing', d: 'Opens 45,000 sq ft bonded warehouse at Port Qasim.' },
    { y: '2023', t: 'ATT corridor', d: 'Launches dedicated Afghan Transit Trade desk via Torkham and Chaman.' },
    { y: '2026', t: 'PSW & digital ops', d: 'Fully integrated with Pakistan Single Window; launches customer portal v2.' },
  ];

  const leaders = [
    { name: 'Yasir T. Ahmed', role: 'Founder & Chief Executive', bio: 'Ex-PIA Cargo. 24 years in Pakistani air & sea freight.' },
    { name: 'Nusrat Siddiqui', role: 'Chief Operating Officer', bio: 'Ex-Maersk Pakistan. Runs ops across KHI, LHE and ISB.' },
    { name: 'Omar Baloch', role: 'Head of Customs', bio: 'Licensed customs agent (1996). Specialist in valuation disputes.' },
    { name: 'Ayesha Mirza', role: 'Head of Client Services', bio: 'Built the YTA Named-Operator model. 11 years at the company.' },
  ];

  return (
    <>
      <PageHero
        eyebrow="About YTA"
        title="Pakistani freight, run like a global forwarder."
        subtitle="Founded in 2008 in Karachi, YTA Freight System is a Pakistan-registered freight forwarder, NVOCC and licensed customs broker. We are 142 people today — half operations, a quarter customs, a quarter commercial."
        crumbs={[{ label: 'About' }]}
      />

      {/* Mission / Vision / Values */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-5 grid md:grid-cols-3 gap-6">
          {[
            { icon: Target, t: 'Mission', d: 'Give Pakistani exporters and importers the same reliability, transparency and speed that Fortune-500 shippers expect — at competitive, honest rates.' },
            { icon: Compass, t: 'Vision', d: 'Be the forwarder of first choice for trade between Pakistan and the rest of the world by 2030.' },
            { icon: Award, t: 'Values', d: 'Honesty on quotes. Accountability on shipments. Respect for every colleague, driver and customer.' },
          ].map(({ icon: I, t, d }) => (
            <div key={t} className="border border-grey-line p-7 card-lift">
              <I size={28} className="text-amber-signal" />
              <div className="mt-4 font-display font-extrabold text-xl text-navy-deep">{t}</div>
              <p className="mt-2 text-slate-brand leading-relaxed">{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Story */}
      <section className="py-20 bg-grey-bg">
        <div className="max-w-7xl mx-auto px-5 grid md:grid-cols-12 gap-10">
          <div className="md:col-span-5">
            <div className="eyebrow text-navy">Our story</div>
            <h2 className="section-title mt-2">From a 3-desk brokerage to Pakistan’s dependable freight partner.</h2>
          </div>
          <div className="md:col-span-7 text-navy-deep leading-relaxed space-y-4">
            <p>YTA was started in 2008 by Yasir T. Ahmed and two former airline-cargo colleagues. The idea was simple: Pakistani importers were being quoted one rate and billed another, and when containers went late, nobody picked up the phone. So YTA was built the opposite way — fixed all-in quotes, a named operator per file, and a WhatsApp number that a human answers.</p>
            <p>Eighteen years later, we move more than 45,000 shipments a year by air, sea and road out of Karachi, Lahore and Islamabad, operate a 45,000 sq ft bonded warehouse at Port Qasim, and clear cargo under every major scheme in the WeBOC / PSW system. We’re still family-owned, still headquartered in Karachi, and still obsessed with the same thing we were in 2008 — doing what we said we’d do.</p>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-5">
          <div className="eyebrow text-navy">Milestones</div>
          <h2 className="section-title mt-2 mb-10">18 years, one trajectory.</h2>
          <div className="relative">
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] bg-grey-line" />
            <div className="space-y-10">
              {timeline.map((t, i) => (
                <div key={t.y} className={`relative pl-14 md:pl-0 md:grid md:grid-cols-2 md:gap-14 ${i % 2 ? 'md:[&>*:first-child]:col-start-2' : ''}`}>
                  <div className={`absolute left-0 md:left-1/2 -translate-x-1/2 w-9 h-9 bg-amber-signal text-navy-deep flex items-center justify-center font-display font-extrabold text-[10px]`}>{t.y}</div>
                  <div className={`${i % 2 ? 'md:text-left md:pl-14' : 'md:text-right md:pr-14'}`}>
                    <div className="font-display font-extrabold text-xl text-navy-deep">{t.t}</div>
                    <p className="text-slate-brand mt-1">{t.d}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="py-20 bg-grey-bg">
        <div className="max-w-7xl mx-auto px-5">
          <div className="eyebrow text-navy">Leadership</div>
          <h2 className="section-title mt-2 mb-10">The people responsible when things go wrong — and right.</h2>
          <div className="grid md:grid-cols-4 gap-5">
            {leaders.map((l) => (
              <div key={l.name} className="bg-white border border-grey-line p-6 card-lift">
                <div className="w-16 h-16 bg-navy-deep text-amber-signal flex items-center justify-center font-display font-extrabold text-xl" style={{ clipPath: 'polygon(10% 0, 100% 0, 90% 100%, 0 100%)' }}>
                  {l.name.split(' ').map(n=>n[0]).slice(0,2).join('')}
                </div>
                <div className="mt-4 font-display font-extrabold text-navy-deep">{l.name}</div>
                <div className="text-xs uppercase tracking-[0.12em] text-amber-hot font-display font-bold mt-0.5">{l.role}</div>
                <p className="text-slate-brand text-sm mt-2 leading-relaxed">{l.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Credentials */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-5 grid md:grid-cols-12 gap-10">
          <div className="md:col-span-5">
            <div className="eyebrow text-navy">Credentials</div>
            <h2 className="section-title mt-2">Licensed, bonded and audited.</h2>
            <p className="section-sub mt-4">All our commitments to you are backed by regulatory licences and third-party memberships we maintain year on year.</p>
            <div className="mt-6 flex items-center gap-3 text-navy-deep">
              <Users size={18}/><span>142 full-time employees</span>
            </div>
            <div className="mt-2 flex items-center gap-3 text-navy-deep">
              <Building2 size={18}/><span>Offices in Karachi (HQ), Lahore, Islamabad</span>
            </div>
          </div>
          <div className="md:col-span-7 grid grid-cols-2 gap-[1px] bg-grey-line">
            {[
              ['PIFFA', 'Pakistan International Freight Forwarders Association'],
              ['FIATA', 'International Federation of Freight Forwarders'],
              ['IATA Cargo', 'Accredited IATA cargo agent #27-3-2241'],
              ['WeBOC', 'Licensed customs broker, Pakistan Customs'],
              ['PSW', 'Pakistan Single Window approved user'],
              ['WCA', 'World Cargo Alliance partner network'],
            ].map(([t,d]) => (
              <div key={t} className="bg-white p-5">
                <div className="flex items-start gap-2"><CheckCircle2 className="text-amber-signal mt-0.5" size={18}/><div>
                  <div className="font-display font-bold text-navy-deep">{t}</div>
                  <div className="text-xs text-slate-brand">{d}</div>
                </div></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABand />
    </>
  );
}
