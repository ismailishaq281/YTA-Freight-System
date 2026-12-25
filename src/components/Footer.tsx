import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Linkedin, Facebook, Instagram, Send, Clock } from 'lucide-react';
import Logo from './Logo';
import { useState } from 'react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);
  const [err, setErr] = useState('');

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr('');
    try {
      const res = await fetch('/api/contacts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: 'Newsletter', email, message: 'Newsletter signup', phone: '', subject: 'Newsletter' })
      });
      if (!res.ok) throw new Error('Failed');
      setDone(true);
      setEmail('');
    } catch { setErr('Could not subscribe — try again.'); }
  };

  return (
    <footer className="relative bg-navy-dark text-white/80">
      {/* Angled top divider */}
      <div className="h-8 bg-white relative overflow-hidden">
        <div className="absolute inset-0 bg-navy-dark" style={{ clipPath: 'polygon(0 100%, 100% 0, 100% 100%)' }} />
      </div>

      <div className="relative motion-lines">
        <div className="max-w-7xl mx-auto px-5 py-16 grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand */}
          <div className="md:col-span-4">
            <Logo variant="light" />
            <p className="mt-5 text-sm text-white/65 leading-relaxed">
              YTA Freight System (Pvt) Ltd is a Pakistan-registered freight forwarder, NVOCC and licensed customs broker moving cargo by air, sea and land across 120+ countries.
            </p>
            <div className="mt-5 space-y-2 text-sm">
              <div className="flex items-start gap-2.5 text-white/75">
                <MapPin size={16} className="text-amber-signal mt-0.5 shrink-0" />
                Suite 704, Shaheen Complex, M.R. Kayani Road, Karachi 74200, Pakistan
              </div>
              <a href="tel:+922134561234" className="flex items-center gap-2.5 text-white/75 hover:text-white">
                <Phone size={16} className="text-amber-signal" /> +92 21 3456 1234
              </a>
              <a href="mailto:info@ytafreight.com.pk" className="flex items-center gap-2.5 text-white/75 hover:text-white">
                <Mail size={16} className="text-amber-signal" /> info@ytafreight.com.pk
              </a>
              <div className="flex items-center gap-2.5 text-white/75">
                <Clock size={16} className="text-amber-signal" /> Mon–Sat, 09:00 – 18:00 PKT
              </div>
            </div>
            <div className="mt-5 flex items-center gap-3">
              {[Linkedin, Facebook, Instagram].map((I, i) => (
                <a key={i} href="#" aria-label="social" className="w-9 h-9 border border-white/15 flex items-center justify-center hover:bg-amber-signal hover:text-navy-deep transition">
                  <I size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div className="md:col-span-2">
            <div className="eyebrow text-amber-signal mb-4">Services</div>
            <ul className="space-y-2 text-sm">
              <li><Link to="/services/air-freight" className="hover:text-amber-signal">Air Freight</Link></li>
              <li><Link to="/services/sea-freight" className="hover:text-amber-signal">Sea Freight</Link></li>
              <li><Link to="/services/land-transport" className="hover:text-amber-signal">Land Transport</Link></li>
              <li><Link to="/services/customs-clearance" className="hover:text-amber-signal">Customs Clearance</Link></li>
              <li><Link to="/services/warehousing" className="hover:text-amber-signal">Warehousing</Link></li>
              <li><Link to="/services/project-cargo" className="hover:text-amber-signal">Project Cargo</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div className="md:col-span-2">
            <div className="eyebrow text-amber-signal mb-4">Company</div>
            <ul className="space-y-2 text-sm">
              <li><Link to="/about" className="hover:text-amber-signal">About us</Link></li>
              <li><Link to="/industries" className="hover:text-amber-signal">Industries</Link></li>
              <li><Link to="/track" className="hover:text-amber-signal">Track shipment</Link></li>
              <li><Link to="/quote" className="hover:text-amber-signal">Request quote</Link></li>
              <li><Link to="/contact" className="hover:text-amber-signal">Contact</Link></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="md:col-span-4">
            <div className="eyebrow text-amber-signal mb-4">Freight intelligence, monthly</div>
            <p className="text-sm text-white/65 mb-4">Rates, port advisories and trade-lane news from our Karachi desk — once a month, no fluff.</p>
            <form onSubmit={submit} className="flex">
              <input
                type="email" required value={email} onChange={e=>setEmail(e.target.value)}
                placeholder="you@company.com"
                className="flex-1 bg-white/5 border border-white/15 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:bg-white/10"
              />
              <button type="submit" className="bg-amber-signal text-navy-deep px-4 font-display font-bold uppercase tracking-[0.1em] text-[12px] inline-flex items-center gap-1">
                <Send size={14}/> Join
              </button>
            </form>
            {done && <div className="mt-2 text-xs text-amber-signal">Subscribed — thank you.</div>}
            {err && <div className="mt-2 text-xs text-red-300">{err}</div>}

            <div className="mt-6 border border-white/10 p-4">
              <div className="eyebrow text-white/50 mb-2">Licences & memberships</div>
              <div className="text-xs text-white/60 leading-relaxed">
                PIFFA Member · FIATA Registered · WeBOC Licensed Broker · PSW Approved · IATA Cargo Agent
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10">
          <div className="max-w-7xl mx-auto px-5 py-5 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-white/50">
            <div>© {new Date().getFullYear()} YTA Freight System (Pvt) Ltd. All rights reserved. · NTN 7291834-5</div>
            <div className="flex gap-5">
              <a href="#" className="hover:text-white">Privacy</a>
              <a href="#" className="hover:text-white">Terms</a>
              <a href="#" className="hover:text-white">Sitemap</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
