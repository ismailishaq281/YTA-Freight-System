import { useState } from 'react';
import PageHero from '../components/PageHero';
import CTABand from '../components/CTABand';
import { CheckCircle2, Loader2, AlertCircle } from 'lucide-react';
import { SERVICES } from '../data/services';

export default function Quote() {
  const [form, setForm] = useState({
    service: 'Sea Freight (FCL / LCL)',
    incoterm: 'FOB',
    origin: '',
    destination: '',
    cargo: '',
    weight: '',
    pieces: '',
    ready_date: '',
    name: '',
    company: '',
    email: '',
    phone: '',
    notes: '',
  });
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [err, setErr] = useState('');

  const field = (k: keyof typeof form, v: string) => setForm(f => ({ ...f, [k]: v }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr(''); setLoading(true);
    try {
      if (!form.origin || !form.destination || !form.email || !form.name || !form.cargo) {
        throw new Error('Please fill in the required fields.');
      }
      const res = await fetch('/api/quotes', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form)
      });
      if (!res.ok) throw new Error('Submission failed');
      setDone(true);
    } catch (e: any) {
      setErr(e.message || 'Something went wrong.');
    } finally { setLoading(false); }
  };

  const Input = ({ k, label, type='text', required=false, placeholder='' }: any) => (
    <label className="block">
      <span className="eyebrow text-slate-brand">{label}{required && <span className="text-amber-signal"> *</span>}</span>
      <input required={required} type={type} value={(form as any)[k]} onChange={e=>field(k, e.target.value)} placeholder={placeholder}
        className="mt-1.5 w-full border border-grey-line bg-white px-3.5 py-3 text-navy-deep focus:border-navy" />
    </label>
  );

  if (done) {
    return (
      <>
        <PageHero eyebrow="Request a quote" title="Quote request received." crumbs={[{label:'Quote'}]} />
        <section className="py-20 bg-white">
          <div className="max-w-3xl mx-auto px-5 text-center">
            <div className="w-20 h-20 bg-amber-signal mx-auto flex items-center justify-center" style={{ clipPath: 'polygon(10% 0, 100% 0, 90% 100%, 0 100%)' }}>
              <CheckCircle2 size={36} className="text-navy-deep"/>
            </div>
            <h2 className="section-title mt-6">Thank you — your request is in.</h2>
            <p className="section-sub mx-auto mt-3">A named operator from our {form.service} desk will come back with a sharp, all-in quote within 2 working hours (Mon–Sat, 09:00–18:00 PKT).</p>
            <div className="mt-8">
              <a href="/" className="btn-dark">Back to home</a>
            </div>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <PageHero
        eyebrow="Request a quote"
        title="Get a sharp, all-in freight quote in 2 hours."
        subtitle="Share your lane and cargo details below. No obligation. A named YTA operator will respond with a proper rate — not a bot."
        crumbs={[{ label: 'Quote' }]}
      />

      <section className="py-14 bg-white">
        <div className="max-w-6xl mx-auto px-5 grid md:grid-cols-12 gap-10">
          <form onSubmit={submit} className="md:col-span-8 space-y-6">
            <div className="grid sm:grid-cols-2 gap-5">
              <label className="block">
                <span className="eyebrow text-slate-brand">Service<span className="text-amber-signal"> *</span></span>
                <select value={form.service} onChange={e=>field('service', e.target.value)} className="mt-1.5 w-full border border-grey-line bg-white px-3.5 py-3 text-navy-deep focus:border-navy">
                  {SERVICES.map(s => <option key={s.slug}>{s.title}</option>)}
                </select>
              </label>
              <label className="block">
                <span className="eyebrow text-slate-brand">Incoterm</span>
                <select value={form.incoterm} onChange={e=>field('incoterm', e.target.value)} className="mt-1.5 w-full border border-grey-line bg-white px-3.5 py-3 text-navy-deep focus:border-navy">
                  {['EXW','FCA','FOB','CFR','CIF','CPT','CIP','DAP','DPU','DDP'].map(i => <option key={i}>{i}</option>)}
                </select>
              </label>
              <Input k="origin" label="Origin (city / port)" required placeholder="Karachi, PK" />
              <Input k="destination" label="Destination (city / port)" required placeholder="Hamburg, DE" />
              <Input k="cargo" label="Cargo description" required placeholder="Knitted garments, 20 pallets" />
              <Input k="ready_date" label="Ready date" type="date" />
              <Input k="weight" label="Total weight (kg)" type="number" placeholder="12500" />
              <Input k="pieces" label="Pieces / packages" type="number" placeholder="20" />
            </div>

            <div className="pt-4 border-t border-grey-line">
              <div className="eyebrow text-navy mb-4">Your details</div>
              <div className="grid sm:grid-cols-2 gap-5">
                <Input k="name" label="Full name" required placeholder="Ayesha Khan" />
                <Input k="company" label="Company" placeholder="Textile Exports Co." />
                <Input k="email" label="Email" type="email" required placeholder="you@company.com" />
                <Input k="phone" label="Phone / WhatsApp" placeholder="+92 300 1234567" />
              </div>
              <label className="block mt-5">
                <span className="eyebrow text-slate-brand">Anything else we should know?</span>
                <textarea rows={4} value={form.notes} onChange={e=>field('notes', e.target.value)} className="mt-1.5 w-full border border-grey-line bg-white px-3.5 py-3 text-navy-deep focus:border-navy" placeholder="Special equipment, hazardous class, reefer temperature, etc." />
              </label>
            </div>

            {err && <div className="flex items-start gap-2 bg-red-50 border border-red-200 text-red-800 p-3 text-sm"><AlertCircle size={16} className="mt-0.5"/> {err}</div>}

            <button disabled={loading} className="btn-amber text-base">
              {loading ? <><Loader2 className="animate-spin" size={16}/> Submitting…</> : 'Submit quote request'}
            </button>
          </form>

          <aside className="md:col-span-4">
            <div className="bg-navy-deep text-white p-7 motion-lines sticky top-32">
              <div className="eyebrow text-amber-signal">What happens next</div>
              <ol className="mt-4 space-y-4 text-sm text-white/80">
                <li className="flex items-start gap-3"><span className="text-amber-signal font-display font-extrabold">01</span><div><div className="font-display font-bold text-white">Review</div>We review the lane, cargo and timing within 30 minutes.</div></li>
                <li className="flex items-start gap-3"><span className="text-amber-signal font-display font-extrabold">02</span><div><div className="font-display font-bold text-white">Rate</div>Carrier rates confirmed and an all-in quote drafted.</div></li>
                <li className="flex items-start gap-3"><span className="text-amber-signal font-display font-extrabold">03</span><div><div className="font-display font-bold text-white">You decide</div>You get the quote by email with a single named operator cc’d.</div></li>
              </ol>
              <div className="mt-6 pt-5 border-t border-white/10 text-xs text-white/60">All quotes are valid for 7 calendar days unless stated. Rates exclude Pakistani sales tax and duties.</div>
            </div>
          </aside>
        </div>
      </section>

      <CTABand />
    </>
  );
}
