import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function NotFound() {
  return (
    <section className="relative bg-navy-deep text-white min-h-[70vh] overflow-hidden">
      <div className="absolute inset-0 motion-lines" />
      <div className="absolute inset-y-0 right-0 w-1/2 bg-navy" style={{ clipPath: 'polygon(20% 0, 100% 0, 100% 100%, 0 100%)' }} />
      <div className="relative max-w-3xl mx-auto px-5 py-28 text-center">
        <div className="eyebrow text-amber-signal">404 · Not found</div>
        <h1 className="font-display font-extrabold text-6xl md:text-8xl mt-4 leading-none">Lost cargo.</h1>
        <p className="mt-5 text-white/70 text-lg">The page you’re looking for doesn’t exist — or the container has already been delivered.</p>
        <Link to="/" className="btn-amber mt-8">Back to home <ArrowRight size={14}/></Link>
      </div>
    </section>
  );
}
