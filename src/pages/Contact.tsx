import { useState } from 'react';
import PageHero from '../components/PageHero';
import { MapPin, Phone, Mail, Clock, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: 'General enquiry', message: '' });
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [err, setErr] = useState('');

  const submit = async (e: React.FormEvent) => {
    e.preventDefault(); setErr(''); setLoading(true);
    try {
      const res = await fetch('/api/contacts', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form)
      });
      if (!res.ok) throw new Error('Failed to send');
      setDone(true);
    } catch (e: any) {
      setErr(e.message || 'Something went wrong.');
    } finally { setLoading(false); }
  };

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Talk to our Karachi ops room."
        subtitle="A real person answers. Office hours Mon–Sat 09:00–18:00 PKT; 24/7 emergency ops for live shipments."
        crumbs={[{ label: 'Contact' }]}
      />

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-5 grid md:grid-cols-12 gap-10">
          {/* Contact cards */}
          <div className="md:col-span-5 space-y-5">
            <div className="bg-navy-deep text-white p-7 motion-lines">
              <div className="eyebrow text-amber-signal">Head office · Karachi</div>
              <div className="font-display font-extrabold text-xl mt-2">YTA Freight System (Pvt) Ltd</div>
              <div className="mt-3 space-y-2 text-sm text-white/80">
                <div className="flex items-start gap-2"><MapPin size={16} className="text-amber-signal mt-0.5"/>Suite 704, Shaheen Complex, M.R. Kayani Road, Karachi 74200, Pakistan</div>
                <a href="tel:+922134561234" className="flex items-center gap-2 hover:text-amber-signal"><Phone size={16} className="text-amber-signal"/> +92 21 3456 1234</a>
                <a href="mailto:info@ytafreight.com.pk" className="flex items-center gap-2 hover:text-amber-signal"><Mail size={16} className="text-amber-signal"/> info@ytafreight.com.pk</a>
                <div className="flex items-center gap-2"><Clock size={16} className="text-amber-signal"/>Mon–Sat 09:00 – 18:00 PKT</div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-5">
              {[
                { city: 'Lahore', addr: '2nd Floor, Gulberg III, Main Boulevard, Lahore', ph: '+92 42 3577 9922' },
                { city: 'Islamabad', addr: 'Office 12-C, Jinnah Avenue, Blue Area, Islamabad', ph: '+92 51 2822 311' },
                { city: 'Port Qasim', addr: 'YTA Bonded Warehouse, EPZ Phase II, Port Qasim', ph: '+92 21 3472 6600' },
                { city: 'Dubai Desk', addr: 'Jafza Business Center, Jebel Ali Free Zone, UAE', ph: '+971 4 881 2345' },
              ].map((o) => (
                <div key={o.city} className="bg-grey-bg border border-grey-line p-5">
                  <div className="eyebrow text-navy">{o.city}</div>
                  <div className="text-sm text-navy-deep mt-1 leading-relaxed">{o.addr}</div>
                  <div className="text-xs text-slate-brand mt-2">{o.ph}</div>
                </div>
              ))}
            </div>

            {/* Map */}
            <div className="border border-grey-line overflow-hidden">
              <iframe
                title="YTA Freight System Karachi"
                src="https://www.openstreetmap.org/export/embed.html?bbox=67.012%2C24.838%2C67.045%2C24.862&layer=mapnik&marker=24.851%2C67.028"
                className="w-full h-64 border-0" loading="lazy"
              />
            </div>
          </div>

          {/* Form */}
          <div className="md:col-span-7">
            {done ? (
              <div className="bg-grey-bg border border-grey-line p-10 text-center">
                <div className="w-16 h-16 bg-amber-signal mx-auto flex items-center justify-center" style={{ clipPath: 'polygon(10% 0, 100% 0, 90% 100%, 0 100%)' }}><CheckCircle2 size={28} className="text-navy-deep"/></div>
                <h3 className="section-title mt-5">Message received.</h3>
                <p className="section-sub mx-auto mt-2">We’ll be in touch by the next working day.</p>
              </div>
            ) : (
              <form onSubmit={submit} className="bg-grey-bg border border-grey-line p-7">
                <div className="eyebrow text-navy">Send us a message</div>
                <div className="grid sm:grid-cols-2 gap-5 mt-5">
                  <label className="block">
                    <span className="eyebrow text-slate-brand">Full name *</span>
                    <input required value={form.name} onChange={e=>setForm({...form, name:e.target.value})} className="mt-1.5 w-full border border-grey-line bg-white px-3.5 py-3 text-navy-deep" />
                  </label>
                  <label className="block">
                    <span className="eyebrow text-slate-brand">Email *</span>
                    <input required type="email" value={form.email} onChange={e=>setForm({...form, email:e.target.value})} className="mt-1.5 w-full border border-grey-line bg-white px-3.5 py-3 text-navy-deep" />
                  </label>
                  <label className="block">
                    <span className="eyebrow text-slate-brand">Phone</span>
                    <input value={form.phone} onChange={e=>setForm({...form, phone:e.target.value})} className="mt-1.5 w-full border border-grey-line bg-white px-3.5 py-3 text-navy-deep" />
                  </label>
                  <label className="block">
                    <span className="eyebrow text-slate-brand">Subject</span>
                    <select value={form.subject} onChange={e=>setForm({...form, subject:e.target.value})} className="mt-1.5 w-full border border-grey-line bg-white px-3.5 py-3 text-navy-deep">
                      {['General enquiry','Rate request','Customs / clearance','Warehouse / 3PL','Project cargo','Careers','Partnership','Press'].map(s => <option key={s}>{s}</option>)}
                    </select>
                  </label>
                </div>
                <label className="block mt-5">
                  <span className="eyebrow text-slate-brand">Message *</span>
                  <textarea required rows={6} value={form.message} onChange={e=>setForm({...form, message:e.target.value})} className="mt-1.5 w-full border border-grey-line bg-white px-3.5 py-3 text-navy-deep" />
                </label>
                {err && <div className="mt-4 flex items-start gap-2 bg-red-50 border border-red-200 text-red-800 p-3 text-sm"><AlertCircle size={16} className="mt-0.5"/>{err}</div>}
                <button disabled={loading} className="btn-amber mt-6">
                  {loading ? <><Loader2 className="animate-spin" size={16}/> Sending…</> : 'Send message'}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
