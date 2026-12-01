import { useEffect } from 'react';
import { FileText, ArrowRight, ShieldCheck } from 'lucide-react';

export default function DocsRedirect() {
  useEffect(() => {
    // Smoothly redirect to dedicated document platform
    const timer = setTimeout(() => {
      window.location.assign('https://about.grstudios.shop/wiki');
    }, 1200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
      <div className="p-4 bg-amber-400/10 border border-amber-400/30 rounded-2xl mb-6 text-amber-400">
        <FileText size={42} />
      </div>
      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono uppercase bg-white/5 border border-white/10 text-slate-400 mb-3">
        <ShieldCheck size={12} className="text-cyan-400" /> Relay Routing
      </div>
      <h1 className="text-2xl sm:text-3xl font-black text-white uppercase italic tracking-tight mb-2">
        Connecting to Document Platform
      </h1>
      <p className="text-sm text-slate-400 max-w-md mb-6">
        Redirecting you to the dedicated GR Studios AI LLC Wiki at <span className="font-mono text-amber-400">about.grstudios.shop</span>...
      </p>
      <a
        href="https://about.grstudios.shop/wiki"
        className="inline-flex items-center gap-2 px-5 py-2.5 bg-amber-400 text-slate-950 font-bold text-xs uppercase tracking-wider rounded-xl hover:bg-amber-300 transition-colors shadow-lg"
      >
        <span>Open about.grstudios.shop</span>
        <ArrowRight size={14} />
      </a>
    </div>
  );
}

