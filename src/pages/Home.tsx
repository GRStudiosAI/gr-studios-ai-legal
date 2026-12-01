import { motion } from 'motion/react';
import { Shield, Cloud, Bot, Video, ArrowRight, UserCheck, Scale, HelpCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import Logo from '../components/Logo';
import { useBranding } from '../contexts/BrandingContext';

const services = [
  {
    title: 'GR Cloud',
    description: 'High-performance persistent storage and computing clusters for global scale.',
    icon: Cloud,
    color: 'cyber-cyan',
  },
  {
    title: 'AI Services',
    description: 'Advanced neural networks and automated processing protocols for global compliance.',
    icon: Bot,
    color: 'cyber-purple',
  },
  {
    title: 'Media Suite',
    description: 'High-fidelity streaming and hosting infrastructure for digital entertainment.',
    icon: Video,
    color: 'cyber-pink',
  },
];

const legalQuickLinks = [
  { name: 'Privacy Policy', path: '/privacy', icon: Shield },
  { name: 'Terms of Service', path: '/terms', icon: Scale },
  { name: 'Refund Policy', path: '/refund', icon: UserCheck },
  { name: 'Support Center', path: '/support', icon: HelpCircle },
];

export default function Home() {
  const { branding } = useBranding();

  const cleanLogoUrl = branding.logoUrl || `${import.meta.env.BASE_URL}android-chrome-512x512.png`;

  return (
    <div className="relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute top-0 left-0 w-full h-screen pointer-events-none z-0">
        <div 
          className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full blur-[120px]" 
          style={{ backgroundColor: 'rgba(var(--primary-color-rgb), 0.1)' }}
        />
        <div 
          className="absolute bottom-[-10%] left-[10%] w-[400px] h-[400px] rounded-full blur-[100px]" 
          style={{ backgroundColor: 'rgba(var(--accent-color-rgb), 0.1)' }}
        />
        <div className="absolute inset-0 cyber-grid opacity-[0.03]" />
      </div>

      {/* Hero Section */}
      <section className="relative min-h-[auto] md:min-h-[85vh] flex items-center pt-8 pb-10 lg:pt-20 lg:pb-32 z-10 w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -15 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
            >
              <div className="flex items-center gap-2 mb-3 lg:mb-6">
                <span className="px-1.5 py-0.5 lg:px-2 lg:py-0.5 bg-[var(--accent-color)]/10 text-[var(--accent-color)] text-[8px] lg:text-[10px] font-bold tracking-tight border border-[var(--accent-color)]/30 rounded">v2.4.0-STABLE</span>
                <div className="h-px w-8 lg:w-24 bg-white/10"></div>
              </div>
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-white tracking-tighter uppercase leading-[1.1] lg:leading-none mb-3 lg:mb-6">
                Legal Operations <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--primary-color)] to-[var(--accent-color)] mt-1 block">{branding.siteName}</span>
              </h1>
              <p className="text-slate-400 text-[11px] lg:text-sm max-w-full sm:max-w-md lg:max-w-2xl leading-relaxed mb-5 lg:mb-10">
                Authorized documentation and policy portal for {branding.siteName} Cloud, AI Services, 
                and Digital Media Ecosystem. Ensuring compliance across all streaming, 
                storage, and account services.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link to="/about" className="w-full sm:w-auto px-4 py-2.5 lg:px-8 lg:py-3 bg-white text-black text-center font-display font-black uppercase tracking-widest text-[9px] lg:text-[11px] rounded transition-all hover:bg-[var(--accent-color)]">
                  Access Platform
                </Link>
                <Link to="/support" className="w-full sm:w-auto px-4 py-2.5 lg:px-8 lg:py-3 text-center bg-[var(--primary-color)]/10 border border-[var(--primary-color)] text-[var(--primary-color)] font-display font-bold uppercase tracking-widest text-[9px] lg:text-[11px] rounded hover:bg-[var(--primary-color)] hover:text-white transition-all shadow-none lg:shadow-[0_0_10px_rgba(168,85,247,0.3)]">
                  Get Support
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="relative mt-8 lg:mt-0 flex justify-center lg:block"
            >
              <div className="relative w-full aspect-square max-w-[200px] lg:max-w-[450px]">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-cyan-400/10 lg:from-purple-500/20 lg:to-cyan-400/20 blur-2xl lg:blur-3xl rounded-full" />
                <div className="relative z-10 w-full h-full bg-slate-950/40 lg:bg-slate-950/60 border border-white/5 rounded-xl lg:rounded-2xl backdrop-blur-xl lg:backdrop-blur-3xl p-5 lg:p-10 flex flex-col items-center justify-center text-center shadow-lg lg:shadow-2xl overflow-hidden">
                   <div className="absolute top-0 right-0 p-2 lg:p-4 opacity-20 italic font-mono text-[7px] lg:text-[8px] tracking-widest">ENCRYPTED</div>
                   <div className="scale-75 lg:scale-100 origin-center flex flex-col items-center justify-center">
                     <Logo size="2xl" vertical hideText />
                   </div>
                   <div className="mt-4 lg:mt-8 flex gap-2 lg:gap-3">
                      <div className="w-1.5 h-1.5 lg:w-2 lg:h-2 rounded-full bg-green-500 shadow-[0_0_8px_#22c55e]"></div>
                      <div className="w-1.5 h-1.5 lg:w-2 lg:h-2 rounded-full bg-cyan-500/50"></div>
                      <div className="w-1.5 h-1.5 lg:w-2 lg:h-2 rounded-full bg-purple-500/50"></div>
                   </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="relative py-24 z-10 border-t border-white/5 bg-slate-950/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {services.map((service, i) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white/5 backdrop-blur-md border border-white/10 p-6 rounded-xl shadow-inner group hover:border-purple-500/50 transition-all cursor-default"
              >
                <div className="w-10 h-10 bg-purple-500/20 rounded flex items-center justify-center mb-5 border border-purple-500/30 transition-colors group-hover:bg-purple-500/40 overflow-hidden">
                  {service.title === 'AI Services' ? (
                    <img 
                      src={cleanLogoUrl} 
                      alt="AI" 
                      className="w-full h-full object-cover scale-150" 
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <service.icon className="w-5 h-5 text-purple-400" />
                  )}
                </div>
                <h3 className="text-white font-bold mb-3 uppercase text-xs tracking-wider">{service.title}</h3>
                <p className="text-[11px] text-slate-400 leading-relaxed mb-4">
                  {service.description}
                </p>
                <div className="h-px bg-white/5 group-hover:bg-purple-500/20 transition-colors" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Legal Quick Links */}
      <section className="relative py-24 z-10 bg-black/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glass-panel p-12 overflow-hidden relative">
            <div className="absolute top-0 right-0 w-64 h-64 bg-neon-purple/5 blur-[80px] rounded-full -mr-32 -mt-32" />
            <div className="relative z-10">
              <h2 className="text-2xl font-black mb-12 uppercase text-center md:text-left">Legal Access Points</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {legalQuickLinks.map((link) => (
                  <Link
                    key={link.name}
                    to={link.path}
                    className="flex flex-col items-center md:items-start p-6 rounded-xl bg-white/5 hover:bg-cyber-purple/10 border border-white/5 hover:border-cyber-purple/30 transition-all group"
                  >
                    <link.icon className="w-8 h-8 text-cyber-purple mb-4 group-hover:scale-110 transition-transform" />
                    <span className="font-display text-sm font-bold text-white mb-2">{link.name}</span>
                    <span className="text-[10px] text-gray-500 uppercase tracking-widest flex items-center gap-1 group-hover:text-cyber-cyan">
                      Access Document <ArrowRight size={10} />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Support Access Section */}
      <section className="relative py-24 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-black mb-6 uppercase leading-tight italic">
                Need <span className="text-cyber-cyan">Assistance?</span>
              </h2>
              <p className="text-gray-400 text-lg mb-8 font-light italic">
                Our operations never stop. Whether you have questions 
                about our terms or need technical guidance on our 
                cloud infrastructure, we're here to help.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-4 p-4 glass-panel border-white/10 italic">
                  <div className="w-10 h-10 rounded-full bg-cyber-cyan/20 flex items-center justify-center text-cyber-cyan">
                    <HelpCircle size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-white">Full-Spectrum Support</h4>
                    <p className="text-xs text-gray-400">24/7 technical and legal inquiries</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 glass-panel border-white/10 italic relative overflow-hidden group">
                  <div className="absolute top-2 right-2 px-1.5 py-0.5 bg-purple-500/10 border border-purple-500/30 rounded text-[7px] text-purple-400 font-black uppercase tracking-[0.2em]">
                    Online
                  </div>
                  <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center text-purple-400 overflow-hidden">
                    <img 
                      src={cleanLogoUrl} 
                      alt="Neural" 
                      className="w-full h-full object-cover scale-150"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-sm">AI Response System</h4>
                    <p className="text-[10px] text-slate-500 italic">Neural support module active.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-cyber-cyan/10 blur-[100px] pointer-events-none" />
              <div className="glass-panel p-10 relative neon-border overflow-hidden">
                <h3 className="text-xl font-bold mb-6 text-center">CONTACT CORE</h3>
                <form className="space-y-4">
                  <div>
                    <input type="text" placeholder="IDENTITY NAME" className="w-full bg-white/5 border border-white/10 p-4 font-mono text-xs focus:ring-1 focus:ring-cyber-cyan outline-none text-white italic" />
                  </div>
                  <div>
                    <input type="email" placeholder="EMAIL@INTERFACE" className="w-full bg-white/5 border border-white/10 p-4 font-mono text-xs focus:ring-1 focus:ring-cyber-cyan outline-none text-white italic" />
                  </div>
                  <div>
                    <textarea placeholder="INQUIRY TRANSMISSION..." rows={4} className="w-full bg-white/5 border border-white/10 p-4 font-mono text-xs focus:ring-1 focus:ring-cyber-cyan outline-none text-white italic"></textarea>
                  </div>
                  <button className="w-full bg-gradient-to-r from-cyber-purple to-cyber-cyan p-[1px] group cursor-pointer">
                    <div className="w-full h-full bg-black py-4 font-display font-bold text-xs uppercase tracking-[0.3em] group-hover:bg-transparent transition-all">
                      Transmit Data
                    </div>
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
