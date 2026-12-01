import { motion } from 'motion/react';
import { HelpCircle, Search, MessageSquare, Book, ShieldAlert, Cpu, Terminal, ChevronDown } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useBranding } from '../contexts/BrandingContext';

const categories = [
  { 
    name: 'Accounts & Sync', 
    icon: Book, 
    color: 'text-cyber-cyan',
    hoverBorder: 'border-cyber-cyan/40',
    hoverGlow: '0 0 15px rgba(34, 211, 238, 0.2)'
  },
  { 
    name: 'Cloud Storage', 
    icon: Cpu, 
    color: 'text-cyber-purple',
    hoverBorder: 'border-cyber-purple/40',
    hoverGlow: '0 0 15px rgba(147, 51, 234, 0.2)'
  },
  { 
    name: 'AI Services', 
    icon: Terminal, 
    color: 'text-cyber-pink',
    hoverBorder: 'border-cyber-pink/40',
    hoverGlow: '0 0 15px rgba(236, 72, 153, 0.2)'
  },
  { 
    name: 'Billing & Plans', 
    icon: ShieldAlert, 
    color: 'text-white',
    hoverBorder: 'border-white/40',
    hoverGlow: '0 0 15px rgba(255, 255, 255, 0.15)'
  },
];

const faqs = [
  {
    question: "How do I secure my GR Studios AI node?",
    answer: "All nodes are secured with AES-256 encryption by default. For enhanced security, access your dashboard and enable Hardware Key Authentication (U2F)."
  },
  {
    question: "What is the data retention policy for deleted accounts?",
    answer: "Accounts undergo a 30-day grace period where data is inaccessible but preserved. After 30 days, data is wiped across all global redundancy points."
  },
  {
    question: "How can I integrate GR AI into my watch face app?",
    answer: "Use our Neural SDK available in the Developer Portal. You'll need an active API bridge key and a verified ecosystem account."
  },
  {
    question: "Where are GR Cloud servers located?",
    answer: "We operate a distributed network of edge nodes across 12 orbital zones and 140 planetary regions to ensure sub-10ms latency."
  }
];

export default function Support() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const { branding } = useBranding();
  const { content } = branding;

  return (
    <div className="relative py-6 md:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
      {/* Top Hero Section Header with isolated stable layers */}
      <div className="relative text-center mb-12 md:mb-24 py-10 md:py-16 px-4 rounded-2xl overflow-hidden bg-slate-900/20 border border-white/5 isolate">
        {/* Isolated Hero Glow & Background Gradients (Uses smooth radial-gradient directly to eliminate heavy blur computations) */}
        <div className="absolute inset-0 -z-10 pointer-events-none overflow-hidden">
          <div 
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] opacity-20 rounded-full"
            style={{
              background: 'radial-gradient(circle at center, rgba(147, 51, 234, 0.12) 0%, rgba(34, 211, 238, 0.04) 45%, transparent 70%)',
            }}
          />
          {/* Subtle neon glow lines */}
          <div 
            className="absolute top-0 inset-x-0 h-[1.5px]"
            style={{
              background: 'linear-gradient(90deg, transparent, rgba(34, 211, 238, 0.25) 50%, transparent)'
            }}
          />
          <div 
            className="absolute bottom-0 inset-x-0 h-[1px]"
            style={{
              background: 'linear-gradient(90deg, transparent, rgba(147, 51, 234, 0.1) 50%, transparent)'
            }}
          />
        </div>

        {/* Hero Contents */}
        <div className="relative z-10 max-w-2xl mx-auto flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-1.5 md:gap-2 px-2.5 md:px-3 py-1 rounded-full bg-cyber-pink/10 border border-cyber-pink/30 mb-4 md:mb-8"
          >
            <HelpCircle className="w-3 h-3 md:w-3.5 md:h-3.5 text-cyber-pink" />
            <span className="text-[8px] md:text-[10px] font-display font-medium uppercase tracking-[0.2em] text-cyber-pink">Support Node Active</span>
          </motion.div>
          
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black uppercase mb-4 md:mb-6 italic leading-tight font-display tracking-wider">
            Support <span className="text-cyber-cyan">Center</span>
          </h1>
          
          <div className="w-full max-w-xl mx-auto relative group mt-2">
            <input 
              type="text" 
              placeholder="Search the archive for help..." 
              className="w-full bg-slate-950/70 backdrop-blur-md p-3.5 pl-10 md:p-5 md:pl-14 font-mono text-xs md:text-sm italic border border-white/10 rounded-lg focus:border-cyber-cyan/50 focus:ring-1 focus:ring-cyber-cyan outline-none transition-all shadow-2xl"
            />
            <Search className="absolute left-3.5 md:left-5 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-cyber-cyan transition-colors w-4 h-4 md:w-5 md:h-5 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Categories */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6 mb-12 md:mb-24">
        {categories.map((cat, i) => (
          <motion.div
            key={cat.name}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="relative p-4 md:p-8 text-center bg-slate-950/40 backdrop-blur-md border border-white/10 group cursor-pointer transition-all duration-300 rounded-xl md:rounded-none overflow-hidden transform-gpu"
            style={{ 
              transform: 'translateZ(0)', 
              backfaceVisibility: 'hidden',
              willChange: 'transform, border-color, box-shadow' 
            }}
          >
            {/* Stable border layer that pre-renders on the GPU; avoiding repaint layout thrashing */}
            <div 
              className={`absolute inset-0 border ${cat.hoverBorder} opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-xl md:rounded-none`}
              style={{
                boxShadow: cat.hoverGlow,
                transform: 'translateZ(0)',
                backfaceVisibility: 'hidden',
              }}
            />
            
            <cat.icon className={`relative z-10 w-6 h-6 md:w-10 md:h-10 mx-auto mb-2 md:mb-4 ${cat.color} group-hover:scale-105 transition-transform duration-300`} />
            <span className="relative z-10 font-display text-[9px] md:text-xs font-bold uppercase tracking-widest text-white leading-tight block">{cat.name}</span>
          </motion.div>
        ))}
      </div>

      {/* FAQ & Troubleshooting */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-12 mb-12 md:mb-24">
        <div className="lg:col-span-2 space-y-3 md:space-y-4">
          <h2 className="text-xl md:text-2xl font-bold uppercase italic mb-4 md:mb-8 flex items-center gap-3 md:gap-4">
            <span className="w-4 md:w-8 h-[1px] bg-cyber-cyan" />
            Common Queries
          </h2>
          {faqs.map((faq, i) => (
            <div key={i} className="glass-panel overflow-hidden rounded-lg md:rounded-none">
              <button 
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                className="w-full p-4 md:p-6 text-left flex justify-between items-center group cursor-pointer"
              >
                <span className="font-bold text-gray-200 group-hover:text-cyber-cyan transition-colors italic text-xs md:text-base pr-4">{faq.question}</span>
                <ChevronDown className={`text-gray-500 transition-transform shrink-0 w-4 h-4 md:w-5 md:h-5 ${openFaq === i ? 'rotate-180' : ''}`} />
              </button>
              <motion.div
                initial={false}
                animate={{ height: openFaq === i ? 'auto' : 0 }}
                className="overflow-hidden bg-white/5"
              >
                <div className="p-4 md:p-6 text-gray-400 text-xs md:text-sm leading-relaxed border-t border-white/5 italic font-light">
                  {faq.answer}
                </div>
              </motion.div>
            </div>
          ))}
        </div>

        <div className="space-y-6 md:space-y-8 mt-4 lg:mt-0 flex flex-col h-full">
          <h2 className="text-xl md:text-2xl font-bold uppercase italic mb-4 md:mb-8">Support Uplink</h2>

          {/* Emergency Protocol / Live Chat Section */}
          <div className="glass-panel p-5 md:p-8 border-cyber-purple/20 relative group rounded-xl md:rounded-2xl overflow-hidden flex flex-col justify-between">
            <div className="absolute top-0 right-0 p-2 md:p-3 opacity-50"><MessageSquare className="w-3 h-3 md:w-4 md:h-4 text-cyber-purple" /></div>
            <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-cyber-purple/5 rounded-full blur-2xl group-hover:bg-cyber-purple/10 transition-colors" />
            
            <div className="flex flex-col mb-6">
              <div className="flex items-center gap-4 mb-4 md:mb-6">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg md:rounded-xl bg-cyber-purple/20 border border-cyber-purple/30 flex items-center justify-center overflow-hidden">
                  <MessageSquare className="w-5 h-5 text-cyber-purple" />
                </div>
                <h3 className="font-bold text-white italic text-sm md:text-base">Human Protocol</h3>
              </div>

              <p className="text-[10px] md:text-xs text-gray-400 mb-6 font-light leading-relaxed italic">
                Need specialized human assistance? Our technical operators are scaling up.
              </p>

              <div className="relative">
                <button 
                  disabled
                  className="w-full py-3 md:py-4 bg-slate-900 border border-white/5 text-slate-500 font-display font-bold text-[9px] md:text-xs uppercase tracking-widest cursor-not-allowed rounded-xl flex items-center justify-center relative overflow-hidden group/beta"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-amber-500/5 to-cyber-cyan/5 animate-pulse" />
                  Launch Live Chat
                </button>
                <div className="mt-4 flex flex-col items-center gap-1.5">
                  <div className="px-2 py-0.5 bg-amber-500/10 border border-amber-500/30 rounded flex items-center gap-2">
                    <span className="text-[7px] font-black uppercase tracking-widest text-amber-500 animate-pulse">BETA — HUMAN SUPPORT COMING SOON</span>
                  </div>
                  <span className="text-[7px] text-slate-600 font-mono uppercase tracking-widest text-center">Live human operators are currently unavailable.</span>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-white/5 space-y-2">
              <p className="text-[9px] uppercase font-black tracking-widest text-slate-500 italic mb-2">Emergency Uplink:</p>
              <p className="text-[10px] md:text-xs text-gray-300 font-mono flex justify-between">
                <span>PHN:</span> <span>{content.contact.phone}</span>
              </p>
              <p className="text-[10px] md:text-xs text-gray-300 font-mono flex justify-between">
                <span>EML:</span> <span className="text-cyber-cyan">{content.contact.supportEmail}</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom CTA */}
      <motion.div
        whileInView={{ opacity: 1, y: 0 }}
        initial={{ opacity: 0, y: 15 }}
        viewport={{ once: true }}
        className="glass-panel p-6 md:p-16 text-center bg-gradient-to-br from-cyber-purple/10 to-transparent border-cyber-purple/30 rounded-xl md:rounded-none relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 p-3 md:p-4 opacity-30 italic font-mono text-[7px] md:text-[8px] tracking-widest text-slate-500">BETA_MODULE</div>

        <MessageSquare className="w-8 h-8 md:w-12 md:h-12 text-cyber-purple mx-auto mb-4 md:mb-6" />
        <h2 className="text-xl md:text-3xl font-black uppercase mb-3 md:mb-4 leading-tight flex flex-wrap items-center justify-center gap-2">
          <span>Still Encountering Faults?</span>
          <span className="inline-flex items-center px-2 py-0.5 bg-cyber-cyan/15 border border-cyber-cyan/35 rounded text-[9px] md:text-[10px] text-cyber-cyan font-bold uppercase tracking-wider align-middle">
            BETA — SUPPORT TICKETS COMING SOON
          </span>
        </h2>
        <p className="text-xs md:text-sm text-gray-400 mb-3 max-w-lg mx-auto italic font-light leading-relaxed">
          Submit a priority ticket and our system architects will investigate your 
          transmission errors within the next 4 processing cycles.
        </p>
        <p className="text-[10px] text-slate-500 mb-6 md:mb-8 max-w-md mx-auto leading-relaxed">
          Support Tickets is currently under development and will be available in a future update.
        </p>
        <button 
          disabled
          className="px-6 py-3 md:px-10 md:py-4 glass-panel border-white/10 text-slate-500 font-display font-bold uppercase tracking-widest text-[10px] md:text-sm transition-all cursor-not-allowed rounded-lg md:rounded-none w-full sm:w-auto opacity-40 select-none pointer-events-none"
        >
          Open Support Ticket
        </button>
      </motion.div>
    </div>
  );
}
