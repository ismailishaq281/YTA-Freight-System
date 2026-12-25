import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import PageHero from '../components/PageHero';
import CTABand from '../components/CTABand';
import { PackageSearch, Loader2, CheckCircle2, Clock3, Truck, Ship, Plane, FileCheck2, Warehouse, MapPin } from 'lucide-react';

type Event = { id: number; shipment_id: number; location: string; status: string; note: string; event_at: string };
type Shipment = {
  id: number;
  tracking_no: string;
  mode: string;
  origin: string;
  destination: string;
  carrier: string;
  reference: string;
  weight_kg: number;
  pieces: number;
  eta: string;
  status: string;
  events?: Event[];
};

const ICON: Record<string, any> = {
  air: Plane, sea: Ship, land: Truck, customs: FileCheck2, warehouse: Warehouse,
};

export default function Track() {
  const [params] = useSearchParams();
  const [no, setNo] = useState(params.get('no') || '');
  const [data, setData] = useState<Shipment | null>(null);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState('');

  const lookup = async (tn: string) => {
    if (!tn) return;
    setLoading(true); setErr(''); setData(null);
    try {
      const res = await fetch(`/api/shipments?tracking_no=${encodeURIComponent(tn)}`);
      if (!res.ok) throw new Error('Not found');
      const json = await res.json();
      if (!json || !json.id) throw new Error('Not found');
      setData(json);
    } catch (e: any) {
      setErr(`We couldn’t find tracking number “${tn}”. Check the format (e.g. YTA-2611-00421) and try again.`);
    } finally { setLoading(false); }
  };

  useEffect(() => { if (params.get('no')) lookup(params.get('no')!); }, []); // eslint-disable-line

  const submit = (e: React.FormEvent) => { e.preventDefault(); lookup(no.trim()); };

  const Icon = data ? (ICON[data.mode] || Truck) : Truck;

  return (
    <>
      <PageHero
        eyebrow="Shipment tracking"
        title="Where is my cargo?"
        subtitle="Enter your YTA tracking number, BL/AWB or carrier booking number. Live events update every 15 minutes."
        crumbs={[{ label: 'Track' }]}
      />

      <section className="py-14 bg-white">
        <div className="max-w-4xl mx-auto px-5">
          <form onSubmit={submit} className="flex gap-0 shadow-[0_18px_40px_-24px_rgba(15,35,64,0.3)]">
            <input value={no} onChange={e=>setNo(e.target.value)} placeholder="YTA-2611-00421 or BL / AWB" className="flex-1 px-5 py-4 border border-grey-line text-navy-deep focus:bg-grey-bg" />
            <button className="bg-amber-signal text-navy-deep px-6 font-display font-bold uppercase tracking-[0.1em] text-sm inline-flex items-center gap-2">
              {loading ? <Loader2 className="animate-spin" size={18}/> : <PackageSearch size={18}/>} Track
            </button>
          </form>
          <div className="mt-3 text-xs text-slate-brand">Try: <button type="button" onClick={()=>{setNo('YTA-2611-00421');lookup('YTA-2611-00421');}} className="underline text-navy">YTA-2611-00421</button> · <button type="button" onClick={()=>{setNo('YTA-2611-00388');lookup('YTA-2611-00388');}} className="underline text-navy">YTA-2611-00388</button> · <button type="button" onClick={()=>{setNo('YTA-2611-00142');lookup('YTA-2611-00142');}} className="underline text-navy">YTA-2611-00142</button></div>

          {err && <div className="mt-6 bg-red-50 border border-red-200 text-red-800 p-4 text-sm">{err}</div>}

          {data && (
            <div className="mt-10">
              <div className="bg-navy-deep text-white p-6 md:p-8 motion-lines">
                <div className="flex items-start justify-between gap-4 flex-wrap">
                  <div>
                    <div className="eyebrow text-amber-signal">Tracking · {data.tracking_no}</div>
                    <div className="font-display font-extrabold text-2xl mt-1">{data.origin} → {data.destination}</div>
                    <div className="text-sm text-white/70 mt-1">{data.carrier} · {data.weight_kg} kg · {data.pieces} pcs · Ref {data.reference}</div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-white/10 flex items-center justify-center"><Icon size={22} className="text-amber-signal"/></div>
                    <div>
                      <div className="eyebrow text-amber-signal">Status</div>
                      <div className="font-display font-bold">{data.status}</div>
                    </div>
                  </div>
                </div>
                <div className="mt-5 pt-5 border-t border-white/10 grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div><div className="eyebrow text-amber-signal">Mode</div><div className="font-display font-bold capitalize mt-1">{data.mode}</div></div>
                  <div><div className="eyebrow text-amber-signal">ETA</div><div className="font-display font-bold mt-1">{new Date(data.eta).toDateString()}</div></div>
                  <div><div className="eyebrow text-amber-signal">Pieces</div><div className="font-display font-bold mt-1">{data.pieces}</div></div>
                  <div><div className="eyebrow text-amber-signal">Weight</div><div className="font-display font-bold mt-1">{data.weight_kg} kg</div></div>
                </div>
              </div>

              <div className="mt-8">
                <div className="eyebrow text-navy mb-4">Event timeline</div>
                <ol className="relative border-l-2 border-grey-line pl-6 space-y-6">
                  {(data.events || []).map((e, i) => {
                    const done = i < (data.events!.length - 1);
                    const Mark = done ? CheckCircle2 : Clock3;
                    return (
                      <li key={e.id} className="relative">
                        <span className="absolute -left-[33px] top-1 w-6 h-6 bg-white border-2 border-amber-signal flex items-center justify-center">
                          <Mark size={14} className="text-amber-signal"/>
                        </span>
                        <div className="font-display font-bold text-navy-deep">{e.status}</div>
                        <div className="text-xs text-slate-brand mt-0.5 flex items-center gap-1"><MapPin size={12}/> {e.location} · {new Date(e.event_at).toLocaleString()}</div>
                        {e.note && <div className="text-sm text-slate-brand mt-1">{e.note}</div>}
                      </li>
                    );
                  })}
                </ol>
              </div>
            </div>
          )}
        </div>
      </section>

      <CTABand />
    </>
  );
}
