import PageHero from '../components/PageHero';
import CTABand from '../components/CTABand';
import { Shirt, Pill, Car, Leaf, ShoppingBag, Fuel, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const INDUSTRIES = [
  { icon: Shirt, t: 'Textile & Apparel', d: 'Pakistan’s largest export sector. We handle FOB, FCA and DDP shipments for knitwear, denim and home textiles to the EU, US and UK.', lanes: ['KHI → Hamburg', 'KHI → NYC', 'KHI → Southampton'] },
  { icon: Pill, t: 'Pharmaceuticals', d: 'Temperature-controlled air and sea lanes for finished dose, APIs and vaccines. CEIV-aligned partners and full regulatory documentation.', lanes: ['KHI → Nairobi', 'KHI → Riyadh', 'KHI → Addis Ababa'] },
  { icon: Car, t: 'Automotive', d: 'JIT inbound for assembly lines, CKD / SKD kits and aftermarket parts distribution. Dedicated milk-runs and bonded warehousing.', lanes: ['Yokohama → KHI', 'Shanghai → KHI', 'Bangkok → KHI'] },
  { icon: Leaf, t: 'Agri & Perishables', d: 'Reefer sea for mangoes, kinnow and rice, and cool-chain air for halal meat and seafood. End-to-end temperature records and phyto-certificates.', lanes: ['KHI → Dubai', 'KHI → Dammam', 'KHI → Kuala Lumpur'] },
  { icon: ShoppingBag, t: 'Retail & E-commerce', d: 'Cross-border parcel, Amazon FBA prep, Daraz fulfilment and B2C last-mile. We run returns processing in Karachi for several UK merchants.', lanes: ['Shenzhen → KHI', 'KHI → Amazon EU', 'KHI → Amazon US'] },
  { icon: Fuel, t: 'Oil, Gas & Projects', d: 'Breakbulk, ODC and heavy-lift for refineries, wind and power projects. Hazardous Classes 2–9 handled under full HSE discipline.', lanes: ['KHI → Jhimpir wind corridor', 'KHI → Thar coal fields', 'KPT → Jamshoro'] },
];

export default function Industries() {
  return (
    <>
      <PageHero
        eyebrow="Industries"
        title="Freight expertise tuned to each industry’s rhythm."
        subtitle="The paperwork, packing, temperature and compliance that a shipment of frozen shrimp needs is nothing like a textile FCL — so we train and staff for each one differently."
        crumbs={[{ label: 'Industries' }]}
      />

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-5 grid md:grid-cols-2 gap-5">
          {INDUSTRIES.map((i) => {
            const I = i.icon;
            return (
              <div key={i.t} className="border border-grey-line p-8 relative card-lift group">
                <div className="flex items-start gap-5">
                  <div className="w-14 h-14 bg-navy-deep text-amber-signal flex items-center justify-center shrink-0" style={{ clipPath: 'polygon(10% 0, 100% 0, 90% 100%, 0 100%)' }}>
                    <I size={24} />
                  </div>
                  <div className="flex-1">
                    <div className="font-display font-extrabold text-2xl text-navy-deep">{i.t}</div>
                    <p className="text-slate-brand mt-2 leading-relaxed">{i.d}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {i.lanes.map((l) => (
                        <span key={l} className="text-[11px] font-display font-semibold uppercase tracking-[0.1em] bg-grey-bg text-navy-deep px-2.5 py-1 border border-grey-line">{l}</span>
                      ))}
                    </div>
                  </div>
                </div>
                <Link to="/quote" className="absolute top-4 right-4 text-navy-deep group-hover:text-amber-hot inline-flex items-center gap-1 text-xs font-display font-bold uppercase tracking-[0.1em]">
                  Quote <ArrowUpRight size={14}/>
                </Link>
              </div>
            );
          })}
        </div>
      </section>

      <CTABand />
    </>
  );
}
