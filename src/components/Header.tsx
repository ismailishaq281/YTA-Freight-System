import { useEffect, useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Mail, Package, ChevronDown, ArrowUpRight } from 'lucide-react';
import Logo from './Logo';

const services = [
  { to: '/services/air-freight', label: 'Air Freight', desc: 'Express & consolidated airfreight worldwide' },
  { to: '/services/sea-freight', label: 'Sea Freight (FCL / LCL)', desc: 'Full and less-than-container loads via major ports' },
  { to: '/services/land-transport', label: 'Land Transport', desc: 'Nationwide trucking & Afghan transit corridor' },
  { to: '/services/customs-clearance', label: 'Customs Clearance', desc: 'Licensed WeBOC/PSW brokerage across Pakistan' },
  { to: '/services/warehousing', label: 'Warehousing & Distribution', desc: 'Bonded & general storage, pick-pack, last-mile' },
  { to: '/services/project-cargo', label: 'Project Cargo & Heavy Lift', desc: 'ODC, breakbulk and turnkey project logistics' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [svcOpen, setSvcOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const loc = useLocation();

  useEffect(() => { setOpen(false); setSvcOpen(false); }, [loc.pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLink = ({ isActive }: { isActive: boolean }) =>
    `font-display text-[13px] uppercase tracking-[0.1em] font-semibold px-3 py-2 transition-colors ${
      isActive ? 'text-navy' : 'text-navy-deep hover:text-navy'
    }`;

  return (
    <header className="sticky top-0 z-50">
      {/* Thin top bar */}
      <div className="bg-navy-deep text-white/80">
        <div className="max-w-7xl mx-auto px-5 flex items-center justify-between h-9 text-[12px]">
          <div className="flex items-center gap-5">
            <a href="tel:+922134561234" className="inline-flex items-center gap-1.5 hover:text-amber-signal">
              <Phone size={13} /> +92 21 3456 1234
            </a>
            <a href="mailto:info@ytafreight.com.pk" className="hidden sm:inline-flex items-center gap-1.5 hover:text-amber-signal">
              <Mail size={13} /> info@ytafreight.com.pk
            </a>
          </div>
          <div className="hidden md:flex items-center gap-4 text-[11px] uppercase tracking-[0.18em]">
            <span className="text-white/50">Karachi · Lahore · Islamabad</span>
            <Link to="/track" className="inline-flex items-center gap-1 text-amber-signal font-semibold hover:underline">
              <Package size={12} /> Track shipment
            </Link>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <div className={`bg-white transition-shadow ${scrolled ? 'shadow-[0_6px_24px_-16px_rgba(15,35,64,0.35)]' : ''}`}>
        <div className="max-w-7xl mx-auto px-5 flex items-center justify-between h-20">
          <Logo />

          <nav className="hidden lg:flex items-center gap-1">
            <NavLink to="/" end className={navLink}>Home</NavLink>
            <div className="relative" onMouseEnter={() => setSvcOpen(true)} onMouseLeave={() => setSvcOpen(false)}>
              <button className={`font-display text-[13px] uppercase tracking-[0.1em] font-semibold px-3 py-2 inline-flex items-center gap-1 ${loc.pathname.startsWith('/services') ? 'text-navy' : 'text-navy-deep hover:text-navy'}`}>
                Services <ChevronDown size={14} />
              </button>
              {svcOpen && (
                <div className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[640px]">
                  <div className="bg-white border border-grey-line shadow-2xl p-3 grid grid-cols-2 gap-1">
                    {services.map((s) => (
                      <Link key={s.to} to={s.to} className="group p-3 hover:bg-grey-bg block border-l-2 border-transparent hover:border-amber-signal">
                        <div className="font-display font-bold text-navy-deep text-[13px] uppercase tracking-[0.06em] flex items-center justify-between">
                          {s.label} <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 text-amber-signal" />
                        </div>
                        <div className="text-slate-brand text-[12px] mt-1">{s.desc}</div>
                      </Link>
                    ))}
                    <Link to="/services" className="col-span-2 mt-2 bg-navy-deep text-white p-3 flex items-center justify-between">
                      <span className="font-display uppercase tracking-[0.1em] text-[12px] font-semibold">All services</span>
                      <ArrowUpRight size={15} className="text-amber-signal" />
                    </Link>
                  </div>
                </div>
              )}
            </div>
            <NavLink to="/industries" className={navLink}>Industries</NavLink>
            <NavLink to="/about" className={navLink}>About</NavLink>
            <NavLink to="/track" className={navLink}>Track</NavLink>
            <NavLink to="/contact" className={navLink}>Contact</NavLink>
          </nav>

          <div className="hidden lg:block">
            <Link to="/quote" className="btn-amber">Request a Quote <ArrowUpRight size={14} /></Link>
          </div>

          <button className="lg:hidden p-2 text-navy-deep" onClick={() => setOpen(!open)} aria-label="Menu">
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="lg:hidden bg-white border-t border-grey-line">
          <div className="max-w-7xl mx-auto px-5 py-4 flex flex-col gap-1">
            {[{to:'/',label:'Home'},{to:'/services',label:'Services'},{to:'/industries',label:'Industries'},{to:'/about',label:'About'},{to:'/track',label:'Track'},{to:'/contact',label:'Contact'}].map((l) => (
              <NavLink key={l.to} to={l.to} end={l.to==='/'} className={({isActive}) => `py-3 border-b border-grey-line font-display uppercase tracking-[0.1em] text-[13px] font-semibold ${isActive ? 'text-navy' : 'text-navy-deep'}`}>{l.label}</NavLink>
            ))}
            <div className="py-4 flex gap-3">
              <Link to="/track" className="btn-dark">Track Shipment</Link>
              <Link to="/quote" className="btn-amber">Get a Quote</Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
