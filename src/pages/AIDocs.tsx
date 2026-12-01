import { motion } from 'motion/react';
import { 
  Server, 
  Cpu, 
  Database, 
  Network, 
  Activity, 
  TrendingUp, 
  Layers, 
  CheckCircle2, 
  DollarSign, 
  Zap, 
  HardDrive, 
  ShieldAlert, 
  Terminal, 
  ArrowRight,
  LineChart,
  Code,
  Video,
  Globe
} from 'lucide-react';
import LegalPage from '../components/LegalPage';

export default function AIDocs() {
  const currentInfrastructure = [
    { name: '1. Discord Bot VM', purpose: 'Discord bot hosting and APIs', specs: 'Standard VM', cost: '$25.00', status: 'Active' },
    { name: '2. Website Backend', purpose: 'Backend services and authentication', specs: 'Standard VM', cost: '$19.99', status: 'Active' },
    { name: '3. Automation Systems', purpose: 'Lightweight automation', specs: 'Serverless', cost: 'Included', status: 'Active' }
  ];

  const brandAndSecurityServices = [
    { name: 'grstudios.shop', type: 'Primary Domain', purpose: 'Primary website domain, Brand identity, and Public platform access', cost: '$35.19/year', status: 'Active' },
    { name: 'Business Email', type: 'Business Email', purpose: 'Professional business communication, Support system, Account management, and Brand communication', cost: '$76.32/year', status: 'Active' },
    { name: 'Reach 100', type: 'Marketing System', purpose: 'Marketing visibility, Search presence, Audience growth, and Business exposure', cost: '$11.88/year', status: 'Active' },
    { name: 'Dark Web Monitoring', type: 'Security Monitoring', purpose: 'Security monitoring, Credential leak detection, Account compromise monitoring, and Brand protection', cost: '$1.49/month', status: 'Active' },
    { name: 'Clocked Family Plan', type: 'Clocked Family Plan', purpose: 'Family device management, Security monitoring, Location services, Account/device protection, and Infrastructure support services', cost: '$23.99/month', status: 'Active' }
  ];

  const vm2Software = [
    { name: 'Ollama', purpose: 'Local model runner', priority: 'Critical' },
    { name: 'Open WebUI', purpose: 'AI chat interface', priority: 'High' },
    { name: 'Dolphin', purpose: 'Uncensored AI model', priority: 'High' },
    { name: 'Llama3', purpose: 'General reasoning', priority: 'Critical' },
    { name: 'DeepSeek', purpose: 'Coding model', priority: 'Medium' },
    { name: 'PostgreSQL', purpose: 'Relational database', priority: 'Critical' },
    { name: 'Redis', purpose: 'Caching & queues', priority: 'High' },
    { name: 'Node.js', purpose: 'Backend runtime', priority: 'Critical' },
    { name: 'Express', purpose: 'API framework', priority: 'Critical' },
    { name: 'Socket.io', purpose: 'Real-time communication', priority: 'High' },
    { name: 'CCXT', purpose: 'Multi-exchange crypto trading framework', priority: 'High' }
  ];

  const vm3Software = [
    { name: 'ComfyUI', purpose: 'Node-based AI generation workflows' },
    { name: 'FFmpeg', purpose: 'Media processing & rendering' },
    { name: 'Stable Diffusion', purpose: 'AI image generation' },
    { name: 'Flux', purpose: 'Advanced image generation' },
    { name: 'AnimateDiff', purpose: 'AI video animation' },
    { name: 'CogVideoX', purpose: 'Text-to-video generation' },
    { name: 'LTX Video', purpose: 'AI video generation' },
    { name: 'Wav2Lip', purpose: 'Lip-syncing' },
    { name: 'XTTS', purpose: 'Voice synthesis & cloning' },
    { name: 'MusicGen', purpose: 'AI music generation' },
    { name: 'NVMe SSD', purpose: 'Model storage & caching' }
  ];

  const tradingSoftware = [
    { name: 'CCXT', purpose: 'Multi-exchange trading APIs' },
    { name: 'TradingView Webhooks', purpose: 'Trading automation signals' },
    { name: 'Binance API', purpose: 'Exchange integration' },
    { name: 'Coinbase API', purpose: 'Exchange integration' },
    { name: 'Kraken API', purpose: 'Exchange integration' },
    { name: 'Ollama', purpose: 'AI reasoning layer' },
    { name: 'PostgreSQL', purpose: 'Trade analytics database' },
    { name: 'Redis', purpose: 'Queue & caching system' }
  ];

  const roadmap = [
    { phase: 'Phase 1', title: 'Current Discord Infrastructure', target: 'VM 1', cost: '~$70.47/month', complexity: 'Low Complexity', status: 'Active', color: 'border-cyan-500/30 text-cyan-400 bg-cyan-500/5' },
    { phase: 'Phase 2', title: 'AI Brain Server', target: 'VM 2', cost: '~$45–90/month', complexity: 'Medium Complexity', status: 'Planned', color: 'border-purple-500/30 text-purple-400 bg-purple-500/5' },
    { phase: 'Phase 3', title: 'GPU Media Server', target: 'VM 3', cost: '~$295.94/month', complexity: 'High Complexity', status: 'Planned', color: 'border-violet-500/30 text-violet-400 bg-violet-500/5' },
    { phase: 'Phase 4', title: 'Trading Automation Infrastructure', target: 'APIs/Webhooks', cost: '~$20–40/month', complexity: 'Medium Complexity', status: 'Planned', color: 'border-emerald-500/30 text-emerald-400 bg-emerald-500/5' },
    { phase: 'Phase 5', title: 'Full AI Production Ecosystem', target: 'VM 1 + VM 2 + VM 3', cost: '~$455–620+/month', complexity: 'Very High Complexity', status: 'Future', color: 'border-pink-500/30 text-pink-400 bg-pink-500/5' },
    { phase: 'Phase 6', title: 'Dedicated Cloud Database Infrastructure', target: 'VM-Based Database Scaling', cost: 'Future Expansion', complexity: 'High Complexity', status: 'Future Expansion', color: 'border-indigo-500/30 text-indigo-400 bg-indigo-500/5' },
    { phase: 'Phase 7', title: 'Advanced Database Scaling (Supabase)', target: 'Supabase + Realtime Infrastructure', cost: '~$25–100+/month', complexity: 'High Complexity', status: 'Future', color: 'border-blue-500/30 text-blue-400 bg-blue-500/5' },
    { phase: 'Phase 8', title: 'Enterprise AI Streaming Infrastructure', target: 'Livepeer Enterprise', cost: 'Enterprise custom annual pricing ($2,500 minimum annual commitment)', complexity: 'Enterprise Complexity', status: 'Long-Term Future', color: 'border-rose-500/30 text-rose-400 bg-rose-500/5' }
  ];

  return (
    <LegalPage title="AI Infrastructure Planning Document" lastUpdated="MAY 23, 2026" version="3.0.0-AID" isWide={true}>
      <div className="w-full flex flex-col space-y-12" id="gr-ai-infrastructure-document">
        
        {/* Document Header Metadata info */}
        <div className="border border-white/5 bg-white/5 p-4 rounded-xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <span className="text-slate-500 text-[9px] uppercase tracking-widest font-black block mb-1">Architectural Blueprint</span>
            <p className="text-xs sm:text-sm text-slate-300 font-medium select-none italic">
              "Current Infrastructure, Future AI Expansion, GPU Rendering Systems, Trading Automation, and Full AI Ecosystem Roadmap"
            </p>
          </div>
          <div className="px-3 py-1 bg-cyan-400/10 border border-cyan-400/20 rounded-md">
            <span className="text-cyan-400 font-mono text-[10px] uppercase font-bold tracking-wider">Status: ACTIVE WORKFLOW</span>
          </div>
        </div>

        {/* SECTION 1 - CURRENT INFRASTRUCTURE */}
        <section className="space-y-6" id="section-1-current-infrastructure">
          <div className="flex items-center gap-2 border-b border-white/5 pb-2">
            <Server className="w-5 h-5 text-cyan-400" />
            <h2 className="text-lg font-black text-white uppercase tracking-wider font-sans italic m-0">
              01 // Current Infrastructure
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-slate-900/40 border border-white/5 rounded-xl p-5 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-black text-white uppercase tracking-wider m-0">Operational Summary</h3>
                <span className="text-cyan-400 font-mono text-xs font-bold">~$70.47/mo</span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed m-0">
                The current system landscape operates entirely off digital CPU instances serving core client/server pipelines securely.
              </p>
              <div className="text-xs text-slate-400 space-y-2 m-0 p-0">
                <p className="m-0">Current monthly cost: <strong className="text-white">~$70.47/month</strong></p>
                <div className="mt-1">
                  <span className="text-[10px] font-bold text-slate-500 uppercase block mb-1">Active Systems:</span>
                  <div className="flex flex-wrap gap-1.5">
                    <span className="bg-white/5 border border-white/5 text-slate-300 rounded px-2 py-0.5 text-[9px] font-mono">Discord bot VM</span>
                    <span className="bg-white/5 border border-white/5 text-slate-300 rounded px-2 py-0.5 text-[9px] font-mono">Website backend</span>
                    <span className="bg-white/5 border border-white/5 text-slate-300 rounded px-2 py-0.5 text-[9px] font-mono">Lightweight automation systems</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-slate-900/40 border border-white/5 rounded-xl p-5 space-y-3">
              <h3 className="text-xs font-black text-white uppercase tracking-wider m-0">Infrastructure Limits</h3>
              <p className="text-xs text-slate-400 leading-relaxed m-0">
                The current VMs function beautifully for non-generative endpoints but lack dedicated hardware accelerators.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="bg-red-500/5 text-red-400 border border-red-500/20 rounded px-2 py-0.5 text-[9px] uppercase font-bold tracking-wider">No GPU rendering</span>
                <span className="bg-red-500/5 text-red-400 border border-red-500/20 rounded px-2 py-0.5 text-[9px] uppercase font-bold tracking-wider">No AI media generation</span>
                <span className="bg-red-500/5 text-red-400 border border-red-500/20 rounded px-2 py-0.5 text-[9px] uppercase font-bold tracking-wider">No AI video rendering</span>
                <span className="bg-red-500/5 text-red-400 border border-red-500/20 rounded px-2 py-0.5 text-[9px] uppercase font-bold tracking-wider">No Stable Diffusion</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-2">
            <div>
              <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3 flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Current Capabilities
              </h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-400 m-0 p-0 list-none">
                <li className="bg-white/5 border border-white/5 rounded-lg px-3 py-2 flex items-center gap-2">
                  <span className="text-cyan-400">●</span> Discord bot hosting
                </li>
                <li className="bg-white/5 border border-white/5 rounded-lg px-3 py-2 flex items-center gap-2">
                  <span className="text-cyan-400">●</span> Core Web APIs
                </li>
                <li className="bg-white/5 border border-white/5 rounded-lg px-3 py-2 flex items-center gap-2">
                  <span className="text-cyan-400">●</span> Platform Authentication
                </li>
                <li className="bg-white/5 border border-white/5 rounded-lg px-3 py-2 flex items-center gap-2">
                  <span className="text-cyan-400">●</span> Website backend
                </li>
                <li className="bg-white/5 border border-white/5 rounded-lg px-3 py-2 flex items-center gap-2">
                  <span className="text-cyan-400">●</span> Lightweight automation
                </li>
                <li className="bg-white/5 border border-white/5 rounded-lg px-3 py-2 flex items-center gap-2">
                  <span className="text-cyan-400">●</span> Backend orchestration
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3 flex items-center gap-1.5">
                <ShieldAlert className="w-3.5 h-3.5 text-red-400" /> Current Limitations
              </h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-400 m-0 p-0 list-none">
                <li className="bg-red-500/5 border border-red-500/10 rounded-lg px-3 py-2 flex items-center gap-2 text-slate-500">
                  <span className="text-red-500">✕</span> No GPU rendering
                </li>
                <li className="bg-red-500/5 border border-red-500/10 rounded-lg px-3 py-2 flex items-center gap-2 text-slate-500">
                  <span className="text-red-500">✕</span> No AI media generation
                </li>
                <li className="bg-red-500/5 border border-red-500/10 rounded-lg px-3 py-2 flex items-center gap-2 text-slate-500">
                  <span className="text-red-500">✕</span> No AI video rendering
                </li>
                <li className="bg-red-500/5 border border-red-500/10 rounded-lg px-3 py-2 flex items-center gap-2 text-slate-500">
                  <span className="text-red-500">✕</span> No Stable Diffusion support
                </li>
              </ul>
            </div>
          </div>

          {/* Current Table */}
          <div className="overflow-x-auto border border-white/5 rounded-xl bg-slate-950/20" id="current-system-matrix-container">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-white/5 bg-white/5">
                  <th className="p-3 text-[10px] uppercase font-black text-slate-400 tracking-wider">System Node</th>
                  <th className="p-3 text-[10px] uppercase font-black text-slate-400 tracking-wider">Specs</th>
                  <th className="p-3 text-[10px] uppercase font-black text-slate-400 tracking-wider">Core Purpose</th>
                  <th className="p-3 text-[10px] uppercase font-black text-slate-400 tracking-wider">Monthly Cost</th>
                  <th className="p-3 text-[10px] uppercase font-black text-slate-400 tracking-wider">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {currentInfrastructure.map((item, idx) => (
                  <tr key={idx} className="hover:bg-white/5 transition-colors">
                    <td className="p-3 font-bold text-white uppercase">{item.name}</td>
                    <td className="p-3 font-mono text-slate-400">{item.specs}</td>
                    <td className="p-3 text-slate-400">{item.purpose}</td>
                    <td className="p-3 font-mono text-white">{item.cost}</td>
                    <td className="p-3">
                      <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-cyan-400/10 border border-cyan-400/20 text-cyan-400 font-bold text-[8.5px] uppercase tracking-wider">
                        <span className="w-1 h-1 rounded-full bg-cyan-400 animate-pulse" /> {item.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* SECTION 2 - DOMAINS, BRANDING & SECURITY SERVICES */}
        <section className="space-y-6" id="section-2-domains-branding-security">
          <div className="flex items-center gap-2 border-b border-white/5 pb-2">
            <Globe className="w-5 h-5 text-blue-400" />
            <h2 className="text-lg font-black text-white uppercase tracking-wider font-sans italic m-0">
              02 // Domains, Branding & Security Services
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-4">
              <div className="bg-slate-900/40 border border-white/5 rounded-xl p-5 space-y-4">
                <div className="flex justify-between items-start flex-wrap gap-2">
                  <div>
                    <span className="text-blue-400 text-[10px] font-mono tracking-widest uppercase block mb-1">Brand & Security Enclave</span>
                    <h3 className="text-sm font-black text-white uppercase tracking-wider m-0 font-sans italic">Core Identification & Monitoring Services</h3>
                  </div>
                </div>

                <p className="text-xs text-slate-400 leading-relaxed m-0">
                  Core infrastructure services supporting domain management, branding, business communication, security monitoring, and online presence protection. These utility segments protect public platform pathways and coordinate early administrative scaling efforts.
                </p>

                {/* Service Breakdown Matrix */}
                <div className="overflow-x-auto border border-white/5 rounded-xl bg-slate-950/20" id="brand-system-matrix-container">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="border-b border-white/5 bg-white/5">
                        <th className="p-3 text-[10px] uppercase font-black text-slate-400 tracking-wider">Service</th>
                        <th className="p-3 text-[10px] uppercase font-black text-slate-400 tracking-wider">Service Type</th>
                        <th className="p-3 text-[10px] uppercase font-black text-slate-400 tracking-wider">Purpose</th>
                        <th className="p-3 text-[10px] uppercase font-black text-slate-400 tracking-wider">Cost</th>
                        <th className="p-3 text-[10px] uppercase font-black text-slate-400 tracking-wider">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {brandAndSecurityServices.map((item, idx) => (
                        <tr key={idx} className="hover:bg-white/5 transition-colors">
                          <td className="p-3 font-bold text-white uppercase">{item.name}</td>
                          <td className="p-3 font-mono text-slate-400">{item.type}</td>
                          <td className="p-3 text-slate-400">{item.purpose}</td>
                          <td className="p-3 font-mono text-white whitespace-nowrap">{item.cost}</td>
                          <td className="p-3">
                            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-blue-400/10 border border-blue-400/20 text-blue-400 font-bold text-[8.5px] uppercase tracking-wider">
                              <span className="w-1 h-1 rounded-full bg-blue-400 animate-pulse" /> {item.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Infrastructure Notes */}
            <div className="space-y-4">
              <div className="bg-slate-900/40 border border-white/5 rounded-xl p-5 space-y-3 flex flex-col h-full justify-between">
                <div>
                  <div className="flex items-center gap-1.5 mb-2">
                    <Globe className="w-4 h-4 text-blue-400" />
                    <h3 className="text-xs font-black text-white uppercase tracking-wider m-0">Infrastructure Notes</h3>
                  </div>
                  <p className="text-[11px] text-slate-500 leading-relaxed mb-4 m-0">
                    Important operational criteria regarding branding, secure platform identifiers, and corporate administrative infrastructure layers.
                  </p>
                  <div className="space-y-3">
                    <div className="bg-white/5 border border-white/5 p-3 rounded-lg space-y-1">
                      <span className="text-blue-400 font-bold block uppercase text-[10px]">Compute Separation</span>
                      <p className="text-[11px] text-slate-400 m-0 leading-relaxed">Domain infrastructure is separated from AI compute infrastructure.</p>
                    </div>
                    <div className="bg-white/5 border border-white/5 p-3 rounded-lg space-y-1">
                      <span className="text-blue-400 font-bold block uppercase text-[10px]">Future Ecosystem Scaling</span>
                      <p className="text-[11px] text-slate-400 m-0 leading-relaxed">Business communication systems support future ecosystem scaling.</p>
                    </div>
                    <div className="bg-white/5 border border-white/5 p-3 rounded-lg space-y-1">
                      <span className="text-blue-400 font-bold block uppercase text-[10px]">Access Protection</span>
                      <p className="text-[11px] text-slate-400 m-0 leading-relaxed">Security monitoring protects platform accounts and infrastructure access.</p>
                    </div>
                    <div className="bg-white/5 border border-white/5 p-3 rounded-lg space-y-1">
                      <span className="text-blue-400 font-bold block uppercase text-[10px]">Ecosystem Expansion</span>
                      <p className="text-[11px] text-slate-400 m-0 leading-relaxed">Branding infrastructure is required for future AI platform expansion.</p>
                    </div>
                    <div className="bg-white/5 border border-white/5 p-3 rounded-lg space-y-1">
                      <span className="text-blue-400 font-bold block uppercase text-[10px]">Ecosystem Security</span>
                      <p className="text-[11px] text-slate-400 m-0 leading-relaxed">Device management and monitoring services are part of the broader infrastructure security ecosystem.</p>
                    </div>
                    <div className="bg-white/5 border border-white/5 p-3 rounded-lg space-y-1">
                      <span className="text-blue-400 font-bold block uppercase text-[10px]">Operational Account Protection</span>
                      <p className="text-[11px] text-slate-400 m-0 leading-relaxed">Security and monitoring subscriptions support operational account protection and infrastructure management.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3 - AI BRAIN / ORCHESTRATION SERVER */}
        <section className="space-y-6" id="section-3-ai-brain-server">
          <div className="flex items-center gap-2 border-b border-white/5 pb-2">
            <Cpu className="w-5 h-5 text-purple-400" />
            <h2 className="text-lg font-black text-white uppercase tracking-wider font-sans italic m-0">
              03 // Future Phase 1 — AI Brain & Orchestration Server
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-4">
              <div className="bg-slate-900/40 border border-white/5 rounded-xl p-5 space-y-4">
                <div className="flex justify-between items-start flex-wrap gap-2">
                  <div>
                    <span className="text-purple-400 text-[10px] font-mono tracking-widest uppercase block mb-1">Target Instance VM 2</span>
                    <h3 className="text-sm font-black text-white uppercase tracking-wider m-0 font-sans italic">AI Brain / Orchestration Server</h3>
                  </div>
                  <div className="px-3 py-1 bg-purple-500/15 border border-purple-500/30 rounded-md">
                    <span className="text-purple-400 font-mono text-xs font-black">~$40–80 / month</span>
                  </div>
                </div>

                <div className="pt-2">
                  <h4 className="text-[10px] uppercase font-black tracking-widest text-slate-400 mb-2">Core Purpose & Intentions:</h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-400 m-0 p-0 list-none">
                    <li className="flex items-center gap-2"><span className="text-purple-400 font-bold">✦</span> Private AI assistant</li>
                    <li className="flex items-center gap-2"><span className="text-purple-400 font-bold">✦</span> NSFW-capable AI roleplay</li>
                    <li className="flex items-center gap-2"><span className="text-purple-400 font-bold">✦</span> AI orchestration</li>
                    <li className="flex items-center gap-2"><span className="text-purple-400 font-bold">✦</span> Memory system</li>
                    <li className="flex items-center gap-2"><span className="text-purple-400 font-bold">✦</span> Coding assistant</li>
                    <li className="flex items-center gap-2"><span className="text-purple-400 font-bold">✦</span> Prompt generation</li>
                    <li className="flex items-center gap-2"><span className="text-purple-400 font-bold">✦</span> Character systems</li>
                    <li className="flex items-center gap-2"><span className="text-purple-400 font-bold">✦</span> Backend APIs</li>
                    <li className="flex items-center gap-2"><span className="text-indigo-400 font-bold">✦</span> Trading AI orchestration</li>
                    <li className="flex items-center gap-2"><span className="text-indigo-400 font-bold">✦</span> Market analysis automation</li>
                  </ul>
                </div>

                <div className="pt-4 border-t border-white/5 grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div>
                    <span className="text-[9px] text-slate-500 uppercase font-bold block mb-0.5">Operating System</span>
                    <p className="text-xs font-mono text-white m-0">Ubuntu 22.04 LTS</p>
                  </div>
                  <div>
                    <span className="text-[9px] text-slate-500 uppercase font-bold block mb-0.5">Compute Instance</span>
                    <p className="text-xs font-mono text-white m-0">e2-standard-4</p>
                  </div>
                  <div>
                    <span className="text-[9px] text-slate-500 uppercase font-bold block mb-0.5">Memory Spec</span>
                    <p className="text-xs font-mono text-white m-0">16GB RAM</p>
                  </div>
                  <div>
                    <span className="text-[9px] text-slate-500 uppercase font-bold block mb-0.5">Local Storage</span>
                    <p className="text-xs font-mono text-white m-0">100GB SSD</p>
                  </div>
                </div>
              </div>

              {/* Unique Features */}
              <div className="bg-slate-900/10 border border-white/5 rounded-xl p-5">
                <h4 className="text-[10px] uppercase font-black tracking-widest text-slate-400 mb-3 block">Architectural Features</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-400">
                  <div className="bg-white/5 border border-white/5 p-3 rounded-lg space-y-1">
                    <span className="text-purple-400 font-bold block uppercase text-[10px]">Zero API Dependencies</span>
                    <p className="text-[11px] text-slate-500 m-0 leading-relaxed">Host models entirely locally to scale chat loads without variable API token billing.</p>
                  </div>
                  <div className="bg-white/5 border border-white/5 p-3 rounded-lg space-y-1">
                    <span className="text-purple-400 font-bold block uppercase text-[10px]">Persistent Memory Core</span>
                    <p className="text-[11px] text-slate-500 m-0 leading-relaxed">Employs PostgreSQL and memory caches to log, parse, and reference continuous memories.</p>
                  </div>
                  <div className="bg-white/5 border border-white/5 p-3 rounded-lg space-y-1">
                    <span className="text-purple-400 font-bold block uppercase text-[10px]">Multi-Agent Orchestration</span>
                    <p className="text-[11px] text-slate-500 m-0 leading-relaxed">Runs customized neural setups and agent logic that synchronizes background workflows.</p>
                  </div>
                  <div className="bg-white/5 border border-white/5 p-3 rounded-lg space-y-1">
                    <span className="text-indigo-400 font-bold block uppercase text-[10px]">Trading Automation Support</span>
                    <p className="text-[11px] text-slate-500 m-0 leading-relaxed">Integrates CCXT core alongside Ollama frameworks for real-time market evaluations and trade triggers.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Software Stack */}
            <div className="space-y-4">
              <div className="bg-slate-900/40 border border-white/5 rounded-xl p-5 space-y-3 flex flex-col h-full justify-between">
                <div>
                  <div className="flex items-center gap-1.5 mb-2">
                    <Terminal className="w-4 h-4 text-purple-400" />
                    <h3 className="text-xs font-black text-white uppercase tracking-wider m-0">VM 2 Software Stack</h3>
                  </div>
                  <p className="text-[11px] text-slate-500 leading-relaxed mb-4 m-0">
                    The core software layout handles logical routing, indexing, local models, and external socket transmissions.
                  </p>
                  <div className="space-y-2 max-h-[420px] overflow-y-auto pr-1">
                    {vm2Software.map((item, idx) => (
                      <div key={idx} className="bg-white/5 border border-white/5 p-2 rounded flex justify-between items-center text-xs">
                        <div>
                          <span className="text-white font-bold block">{item.name}</span>
                          <span className="text-[10px] text-slate-500">{item.purpose}</span>
                        </div>
                        <span className={`px-1.5 py-0.5 rounded text-[8px] uppercase font-bold tracking-wider ${
                          item.priority === 'Critical' ? 'bg-red-500/10 text-red-400 border border-red-500/20' :
                          item.priority === 'High' ? 'bg-purple-500/10 text-purple-400 border border-purple-500/20' :
                          'bg-slate-500/10 text-slate-400 border border-slate-500/10'
                        }`}>
                          {item.priority}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 4 - GPU MEDIA SERVER */}
        <section className="space-y-6" id="section-4-gpu-media-server">
          <div className="flex items-center gap-2 border-b border-white/5 pb-2">
            <Zap className="w-5 h-5 text-violet-400" />
            <h2 className="text-lg font-black text-white uppercase tracking-wider font-sans italic m-0">
              04 // Future Phase 2 — GPU Media Render Server
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Core Specs */}
            <div className="space-y-4">
              <div className="bg-slate-900/40 border border-white/5 rounded-xl p-5 space-y-4 flex flex-col h-full justify-between">
                <div className="space-y-4">
                  <div>
                    <span className="text-violet-400 text-[10px] font-mono tracking-widest uppercase block mb-1">Heavy Compute Node VM 3</span>
                    <h3 className="text-sm font-black text-white uppercase tracking-wider m-0 font-sans italic">GPU Media Render Server</h3>
                  </div>
                  <div className="inline-flex px-3 py-1 bg-violet-500/15 border border-violet-500/30 rounded-md">
                    <span className="text-violet-400 font-mono text-xs font-black">~$150–300+ / month (Usage Adaptive)</span>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed m-0">
                    VM 3 serves as the multimedia rendering powerhouse. Using active CUDA hardware, it processes heavy synthesis streams directly.
                  </p>

                  <div className="space-y-3 pt-2">
                    <div className="flex items-start gap-1.5 text-xs text-slate-400">
                      <span className="text-violet-400">✦</span>
                      <div>
                        <strong className="text-slate-300">AI Media Processing:</strong> Generates complex media structures (video frame interpolation, advanced music formats).
                      </div>
                    </div>
                    <div className="flex items-start gap-1.5 text-xs text-slate-400">
                      <span className="text-violet-400">✦</span>
                      <div>
                        <strong className="text-slate-300">Stable Diffusion & Flux:</strong> Operates low-latency tensor models for advanced AI imagery.
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/5 grid grid-cols-2 gap-4">
                  <div>
                    <span className="text-[9px] text-slate-500 uppercase font-bold block mb-0.5">Operating System</span>
                    <p className="text-[11px] font-mono text-white m-0">Ubuntu 22.04 LTS</p>
                  </div>
                  <div>
                    <span className="text-[9px] text-slate-500 uppercase font-bold block mb-0.5">Compute Instance</span>
                    <p className="text-[11px] font-mono text-white m-0">n1-standard-4</p>
                  </div>
                  <div>
                    <span className="text-[9px] text-slate-500 uppercase font-bold block mb-0.5">NVIDIA Hardware</span>
                    <p className="text-[11px] font-mono text-violet-400 font-bold m-0">1x NVIDIA T4 GPU</p>
                  </div>
                  <div>
                    <span className="text-[9px] text-slate-500 uppercase font-bold block mb-0.5">Specs & Storage</span>
                    <p className="text-[11px] font-mono text-white m-0">15GB RAM / 200GB SSD</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Core Rendering Purposes */}
            <div className="bg-slate-900/40 border border-white/5 rounded-xl p-5 space-y-4">
              <h3 className="text-xs font-black text-white uppercase tracking-wider m-0">Purpose & Outputs</h3>
              <p className="text-[11px] text-slate-500 leading-relaxed m-0">
                Designed to automate and output heavy media assets for interactive comics, voice networks, and custom motion visualizers.
              </p>
              <div className="space-y-2">
                <div className="bg-white/5 p-2 rounded border border-white/5 flex items-center justify-between">
                  <span className="text-xs text-slate-300 font-medium">AI Image Generation</span>
                  <span className="text-[9px] bg-cyan-400/10 text-cyan-400 border border-cyan-400/20 px-1 rounded uppercase font-bold">Flux & Stable Diffusion</span>
                </div>
                <div className="bg-white/5 p-2 rounded border border-white/5 flex items-center justify-between">
                  <span className="text-xs text-slate-300 font-medium">AI Video Generation</span>
                  <span className="text-[9px] bg-cyan-400/10 text-cyan-400 border border-cyan-400/20 px-1 rounded uppercase font-bold">AnimateDiff & CogVideoX</span>
                </div>
                <div className="bg-white/5 p-2 rounded border border-white/5 flex items-center justify-between">
                  <span className="text-xs text-slate-300 font-medium">Voice Synthesis & Cloning</span>
                  <span className="text-[9px] bg-purple-400/10 text-purple-400 border border-purple-400/20 px-1 rounded uppercase font-bold">XTTS Framework</span>
                </div>
                <div className="bg-white/5 p-2 rounded border border-white/5 flex items-center justify-between">
                  <span className="text-xs text-slate-300 font-medium">AI Movie & Motion Comics</span>
                  <span className="text-[9px] bg-purple-400/10 text-purple-400 border border-purple-400/20 px-1 rounded uppercase font-bold">Node-Based ComfyUI</span>
                </div>
                <div className="bg-white/5 p-2 rounded border border-white/5 flex items-center justify-between">
                  <span className="text-xs text-slate-300 font-medium">Lip-Syncing Workloads</span>
                  <span className="text-[9px] bg-violet-400/10 text-violet-400 border border-violet-400/20 px-1 rounded uppercase font-bold">Wav2Lip API</span>
                </div>
                <div className="bg-white/5 p-2 rounded border border-white/5 flex items-center justify-between">
                  <span className="text-xs text-slate-300 font-medium">Procedural Music Generation</span>
                  <span className="text-[9px] bg-violet-400/10 text-violet-400 border border-violet-400/20 px-1 rounded uppercase font-bold">MusicGen Engine</span>
                </div>
              </div>
            </div>

            {/* GPU Software Stack */}
            <div className="bg-slate-900/40 border border-white/5 rounded-xl p-5 space-y-4">
              <div className="flex items-center gap-1.5">
                <HardDrive className="w-4 h-4 text-violet-400" />
                <h3 className="text-xs font-black text-white uppercase tracking-wider m-0">VM 3 Software Stack</h3>
              </div>
              <p className="text-[11px] text-slate-500 leading-relaxed m-0">
                Software layers and rendering architectures configured inside active container workspaces.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-[300px] overflow-y-auto pr-1">
                {vm3Software.map((item, idx) => (
                  <div key={idx} className="bg-white/5 border border-white/5 p-2 rounded text-xs">
                    <span className="text-white font-bold block">{item.name}</span>
                    <span className="text-[9px] text-slate-500 block leading-tight">Multimedia Asset Engine</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 5 - FUTURE AI TRADING AUTOMATION SYSTEM */}
        <section className="space-y-6" id="section-5-future-trading-system">
          <div className="flex items-center gap-2 border-b border-white/5 pb-2">
            <LineChart className="w-5 h-5 text-emerald-400" />
            <h2 className="text-lg font-black text-white uppercase tracking-wider font-sans italic m-0">
              05 // Future AI Trading Automation System
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-4">
              <div className="bg-slate-900/40 border border-white/5 rounded-xl p-5 space-y-4">
                <div className="flex justify-between items-start flex-wrap gap-2">
                  <div>
                    <span className="text-emerald-400 text-[10px] font-mono tracking-widest uppercase block mb-1">Trading Integration Module</span>
                    <h3 className="text-sm font-black text-white uppercase tracking-wider m-0 font-sans italic">AI Trading Automation Infrastructure</h3>
                  </div>
                  <div className="px-3 py-1 bg-emerald-500/15 border border-emerald-500/30 rounded-md">
                    <span className="text-emerald-400 font-mono text-xs font-black">~$20–60 / month</span>
                  </div>
                </div>

                <div className="pt-2">
                  <h4 className="text-[10px] uppercase font-black tracking-widest text-slate-400 mb-2">Core Purpose & Functionalities:</h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-400 m-0 p-0 list-none font-sans">
                    <li className="flex items-center gap-2"><span className="text-emerald-400 font-bold">✦</span> AI-assisted crypto trading logic</li>
                    <li className="flex items-center gap-2"><span className="text-emerald-400 font-bold">✦</span> Automated buy/sell execution workflows</li>
                    <li className="flex items-center gap-2"><span className="text-emerald-400 font-bold">✦</span> Real-time portfolio analytics & monitoring</li>
                    <li className="flex items-center gap-2"><span className="text-emerald-400 font-bold">✦</span> Direct Exchange API integrations</li>
                    <li className="flex items-center gap-2"><span className="text-emerald-400 font-bold">✦</span> Discord automation & dynamic trading alerts</li>
                    <li className="flex items-center gap-2"><span className="text-emerald-400 font-bold">✦</span> Real-time AI market analysis cycles</li>
                    <li className="flex items-center gap-2"><span className="text-emerald-300 font-bold">✦</span> Multi-exchange support mechanics</li>
                    <li className="flex items-center gap-2"><span className="text-emerald-300 font-bold">✦</span> Sandbox & safe paper trading frameworks</li>
                  </ul>
                </div>
              </div>

              {/* Trading features */}
              <div className="bg-slate-900/10 border border-white/5 rounded-xl p-5">
                <h4 className="text-[10px] uppercase font-black tracking-widest text-slate-400 mb-3 block">Automation & Exchange Core</h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-slate-400">
                  <div className="bg-white/5 border border-white/5 p-3 rounded-lg space-y-1">
                    <span className="text-emerald-400 font-bold block uppercase text-[10px]">TradingView Webhooks</span>
                    <p className="text-[11px] text-slate-500 m-0 leading-relaxed">Direct signal hooks convert technical charts instantly into active trading triggers.</p>
                  </div>
                  <div className="bg-white/5 border border-white/5 p-3 rounded-lg space-y-1">
                    <span className="text-emerald-400 font-bold block uppercase text-[10px]">Multi-Exchange Network</span>
                    <p className="text-[11px] text-slate-500 m-0 leading-relaxed">Unifies Binance, Coinbase, and Kraken endpoints through consistent internal routing.</p>
                  </div>
                  <div className="bg-white/5 border border-white/5 p-3 rounded-lg space-y-1">
                    <span className="text-emerald-400 font-bold block uppercase text-[10px]">Safe Paper-Trading</span>
                    <p className="text-[11px] text-slate-500 m-0 leading-relaxed">Runs sandboxed mock executions before pushing funds down live production avenues.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Trading Software Stack */}
            <div className="space-y-4">
              <div className="bg-slate-900/40 border border-white/5 rounded-xl p-5 space-y-3 flex flex-col h-full justify-between">
                <div>
                  <div className="flex items-center gap-1.5 mb-2">
                    <Code className="w-4 h-4 text-emerald-400" />
                    <h3 className="text-xs font-black text-white uppercase tracking-wider m-0">Trading Software Stack</h3>
                  </div>
                  <p className="text-[11px] text-slate-500 leading-relaxed mb-4 m-0">
                    The orchestration libraries, APIs, and data caches running trading calculations live on top of the VM 2 environment.
                  </p>
                  <div className="space-y-2 max-h-[350px] overflow-y-auto pr-1">
                    {tradingSoftware.map((item, idx) => (
                      <div key={idx} className="bg-white/5 border border-white/5 p-2 rounded flex justify-between items-center text-xs">
                        <div>
                          <span className="text-white font-bold block">{item.name}</span>
                          <span className="text-[10px] text-slate-500">Trading System Integration</span>
                        </div>
                        <span className="px-1.5 py-0.5 rounded text-[8px] uppercase font-bold tracking-wider bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                          Active API
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 6 - DATABASE & BACKEND INFRASTRUCTURE */}
        <section className="space-y-6" id="section-6-database-backend-infrastructure">
          <div className="flex items-center gap-2 border-b border-white/5 pb-2">
            <Database className="w-5 h-5 text-indigo-400" />
            <h2 className="text-lg font-black text-white uppercase tracking-wider font-sans italic m-0">
              06 // Database, Authentication & Backend Infrastructure
            </h2>
          </div>

          {/* Sub-section: Current Hybrid Backend Architecture Overview */}
          <div className="bg-slate-900/40 border border-white/5 rounded-xl p-5 space-y-4">
            <div className="flex justify-between items-start flex-wrap gap-2">
              <div>
                <span className="text-indigo-400 text-[10px] font-mono tracking-widest uppercase block mb-1">Hybrid Environment Framework</span>
                <h3 className="text-sm font-black text-white uppercase tracking-wider m-0 font-sans italic">Current Hybrid Backend Architecture</h3>
              </div>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed m-0">
              The current system infrastructure leverages a balanced **hybrid backend architecture** operating across multiple specialized cloud systems and platform providers. This distributes tasks based on network efficiency, API performance, and security requirements.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 pt-1">
              {[
                { name: 'Firebase', role: 'Identity & Push Services' },
                { name: 'Supabase', role: 'Postgres DB, Realtime & Custom Storage' },
                { name: 'Discord OAuth', role: 'Platform Authorization Core' },
                { name: 'VM Infrastructure', role: 'Compute & Orchestration Nodes' },
                { name: 'Website Backend', role: 'Interactive Client Pipelines' },
                { name: 'Discord Bot Systems', role: 'Community Integration Channels' }
              ].map((prov, i) => (
                <div key={i} className="bg-white/5 border border-white/5 p-3 rounded-lg text-center font-sans hover:border-white/10 transition-colors">
                  <span className="text-[10px] text-indigo-400 font-bold uppercase tracking-wider block mb-1">{prov.name}</span>
                  <span className="text-[9px] text-slate-500 block leading-tight">{prov.role}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            
            {/* AUTHENTICATION & IDENTITY INFRASTRUCTURE */}
            <div className="bg-slate-900/40 border border-white/5 rounded-xl p-5 space-y-4 flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start flex-wrap gap-2 mb-3">
                  <div>
                    <span className="text-cyan-400 text-[10px] font-mono tracking-widest uppercase block mb-1">Identity Control Matrix</span>
                    <h3 className="text-sm font-black text-white uppercase tracking-wider m-0 font-sans italic">Authentication & Identity Infrastructure</h3>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="bg-slate-950/40 border border-white/5 p-4 rounded-lg space-y-2">
                    <span className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5 font-sans">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                      1. Firebase Authentication
                    </span>
                    <p className="text-[11px] text-slate-400 leading-relaxed m-0">
                      **Primary website authentication**, powering secure user login systems, JWT session token management, client identity registries, and core push notification infrastructures.
                    </p>
                    <div className="pt-1">
                      <span className="text-[8.5px] uppercase font-black text-slate-500 tracking-wider block mb-1">Active Firebase Responsibilities:</span>
                      <div className="flex flex-wrap gap-1.5">
                        {['Authentication & Sign-in Pipelines', 'Push Notification Routing', 'User Session Lifecycles', 'Ecosystem Identity Keys', 'Firebase Cloud Messaging (FCM)'].map((tag, idx) => (
                          <span key={idx} className="bg-white/5 border border-white/5 text-slate-400 rounded px-1.5 py-0.5 text-[8.5px] font-mono">{tag}</span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="bg-slate-950/40 border border-white/5 p-4 rounded-lg space-y-2">
                    <span className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5 font-sans">
                      <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
                      2. Discord OAuth Systems
                    </span>
                    <p className="text-[11px] text-slate-400 leading-relaxed m-0">
                      Coordinates decentralized user accounts directly with the Discord framework, supporting community identity mappings and authorized api execution scopes inside the Discord bot client.
                    </p>
                    <div className="pt-1">
                      <span className="text-[8.5px] uppercase font-black text-slate-500 tracking-wider block mb-1">Active Bot Auth Stack:</span>
                      <div className="flex flex-wrap gap-1.5">
                        {['Discord OAuth Integrations', 'Firebase Account Sync', 'Discord Web API Handshakes', 'Orchestration Infrastructure'].map((tag, idx) => (
                          <span key={idx} className="bg-white/5 border border-white/5 text-slate-400 rounded px-1.5 py-0.5 text-[8.5px] font-mono">{tag}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white/5 border border-cyan-500/10 p-3 rounded-lg mt-2 font-sans">
                <span className="text-cyan-400 font-bold block uppercase text-[10px] mb-1">Authentication Scaling Roadmap</span>
                <p className="text-[11px] text-slate-400 m-0 leading-relaxed">
                  Future infrastructure plans may transition Supabase push systems fully into **Firebase infrastructure**, routing all global push payloads through unified **Firebase Cloud Messaging (FCM)** nodes to optimize edge delivery latencies. Firebase is planned to become the unified push notification provider across the ecosystem.
                </p>
              </div>
            </div>

            {/* SUPABASE BACKEND INFRASTRUCTURE */}
            <div className="bg-slate-900/40 border border-white/5 rounded-xl p-5 space-y-4 flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start flex-wrap gap-2 mb-3">
                  <div>
                    <span className="text-indigo-400 text-[10px] font-mono tracking-widest uppercase block mb-1">Persistent Backend Grid</span>
                    <h3 className="text-sm font-black text-white uppercase tracking-wider m-0 font-sans italic">Supabase Backend Infrastructure</h3>
                  </div>
                  <div className="px-2.5 py-0.5 bg-indigo-500/15 border border-indigo-500/20 rounded">
                    <span className="text-indigo-400 font-mono text-[10px] font-black">~$25–100+/mo</span>
                  </div>
                </div>

                <p className="text-xs text-slate-400 leading-relaxed m-0 mb-3">
                  Supabase addresses high-performance, real-time data persistence, file storage, and webhook-driven backend behaviors, supplementing active user transactions efficiently.
                </p>

                <div className="space-y-3">
                  <div className="bg-slate-950/40 border border-white/5 p-3 rounded-lg">
                    <span className="text-[9px] uppercase font-black text-slate-500 tracking-wider block mb-1.5">Managed Platform Capabilities:</span>
                    <ul className="grid grid-cols-2 gap-1.5 text-xs text-slate-400 p-0 m-0 list-none">
                      <li className="flex items-center gap-1.5"><span className="text-indigo-400">✦</span> Website Storage Systems</li>
                      <li className="flex items-center gap-1.5"><span className="text-indigo-400">✦</span> Database Infrastructure</li>
                      <li className="flex items-center gap-1.5"><span className="text-indigo-400">✦</span> Realtime Backend Systems</li>
                      <li className="flex items-center gap-1.5"><span className="text-indigo-400">✦</span> API Persistence</li>
                      <li className="flex items-center gap-1.5"><span className="text-indigo-400">✦</span> Storage Bucket Systems</li>
                      <li className="flex items-center gap-1.5"><span className="text-indigo-400">✦</span> Websocket Sync Relays</li>
                    </ul>
                  </div>

                  <div className="bg-slate-950/40 border border-white/5 p-3 rounded-lg">
                    <span className="text-[9px] uppercase font-black text-slate-500 tracking-wider block mb-1.5">Supabase Feature Specs:</span>
                    <div className="flex flex-wrap gap-1">
                      {['PostgreSQL Backend DB', 'Secure Media Buckets', 'Edge Database Hooks', 'Realtime Sync Relays', 'Token Session Validation', 'Database Persistence', 'API Infrastructure'].map((item, idx) => (
                        <span key={idx} className="bg-white/5 text-[9px] px-1.5 py-0.5 text-slate-400 border border-white/5 rounded font-mono">{item}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white/5 border border-indigo-500/10 p-3 rounded-lg mt-2 font-sans">
                <span className="text-indigo-400 font-bold block uppercase text-[10px] mb-1">Supabase Scaling & Notes</span>
                <p className="text-[11px] text-slate-400 m-0 leading-relaxed">
                  Supabase currently powers storage, backend database systems, and realtime infrastructure. Firebase and Supabase currently operate together as hybrid backend infrastructure services. Current managed infrastructure simplifies early-stage ecosystem development. Storage grows with AI memory usage, media uploads, and realtime socket pipelines.
                </p>
              </div>
            </div>

          </div>

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

            {/* DISCORD BOT INFRASTRUCTURE */}
            <div className="bg-slate-900/40 border border-white/5 rounded-xl p-5 space-y-4 flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start flex-wrap gap-2 mb-3">
                  <div>
                    <span className="text-cyan-400 text-[10px] font-mono tracking-widest uppercase block mb-1">Interactive Community Gateway</span>
                    <h3 className="text-sm font-black text-white uppercase tracking-wider m-0 font-sans italic">Discord Bot Infrastructure</h3>
                  </div>
                </div>

                <p className="text-xs text-slate-400 leading-relaxed m-0 mb-3">
                  Serves as the front-end user communication interface directly integrated with social servers, translating guild events and instructions into structured API payloads for backend VMs to process.
                </p>

                <div className="space-y-3">
                  <div className="bg-slate-950/40 border border-white/5 p-3 rounded-lg">
                    <span className="text-[9px] uppercase font-black text-slate-500 tracking-wider block mb-2">Platform Capabilities:</span>
                    <ul className="grid grid-cols-2 gap-1.5 text-xs text-slate-400 p-0 m-0 list-none font-sans">
                      <li className="flex items-center gap-2"><span className="text-cyan-400 font-bold">●</span> Discord OAuth Linkages</li>
                      <li className="flex items-center gap-2"><span className="text-cyan-400 font-bold">●</span> Firebase User Sync</li>
                      <li className="flex items-center gap-2"><span className="text-cyan-400 font-bold">●</span> Realtime Discord APIs</li>
                      <li className="flex items-center gap-2"><span className="text-cyan-400 font-bold">●</span> Bot Automation Services</li>
                      <li className="flex items-center gap-2"><span className="text-cyan-400 font-bold">●</span> Orchestration Interfaces</li>
                      <li className="flex items-center gap-2"><span className="text-cyan-400 font-bold">●</span> Guild Directory Grids</li>
                    </ul>
                  </div>

                  <div className="bg-slate-950/40 border border-white/5 p-3 rounded-lg">
                    <span className="text-[9px] uppercase font-black text-slate-500 tracking-wider block mb-1.5">Ecosystem Integration Notes:</span>
                    <p className="text-[11px] text-slate-400 m-0 leading-relaxed">
                      Discord bot systems currently integrate with Firebase infrastructure. Discord OAuth powers platform-level Discord authentication. Firebase supports backend identity and notification systems for bot infrastructure. Bot infrastructure is designed for future AI orchestration expansion.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white/5 border border-cyan-500/10 p-3 rounded-lg mt-2 font-sans">
                <span className="text-cyan-400 font-bold block uppercase text-[10px] mb-1">Architecture Future Intent</span>
                <p className="text-[11px] text-slate-400 m-0 leading-relaxed">
                  The bot client functions on VM 1 and communicates lightweight payload messages to and from active Firestore and Supabase instances, laying the architectural groundwork for next-stage local AI model coordination.
                </p>
              </div>
            </div>

            {/* FUTURE CLOUD DATABASE INFRASTRUCTURE */}
            <div className="bg-slate-900/40 border border-white/5 rounded-xl p-5 space-y-4 flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start flex-wrap gap-2 mb-3">
                  <div>
                    <span className="text-purple-400 text-[10px] font-mono tracking-widest uppercase block mb-1">Enterprise Orchestration Scale</span>
                    <h3 className="text-sm font-black text-white uppercase tracking-wider m-0 font-sans italic">Future Cloud Database Infrastructure</h3>
                  </div>
                </div>

                <p className="text-xs text-slate-400 leading-relaxed m-0 mb-3">
                  At the limit of managed capabilities, high-frequency, complex AI interaction states demand dedicated, low-latency database environments configured on physical clusters.
                </p>

                <div className="space-y-3">
                  <div className="bg-slate-950/40 border border-white/5 p-3 rounded-lg">
                    <span className="text-[9px] uppercase font-black text-slate-500 tracking-wider block mb-1.5">Target Database Stack:</span>
                    <div className="flex flex-wrap gap-1">
                      {['PostgreSQL (VM-Dedicated)', 'Redis Caches', 'Distributed Storage Nodes', 'Orchestration Databases', 'State Logs', 'Sync Hubs'].map((tech, idx) => (
                        <span key={idx} className="bg-purple-500/5 text-purple-300 border border-purple-500/10 text-[9px] font-mono px-1.5 py-0.5 rounded">{tech}</span>
                      ))}
                    </div>
                  </div>

                  <div className="bg-slate-950/40 border border-white/5 p-3 rounded-lg">
                    <span className="text-[9px] uppercase font-black text-slate-500 tracking-wider block mb-1.5">Scaling Strategy Blueprint:</span>
                    <p className="text-[11px] text-slate-400 m-0 leading-relaxed">
                      Begin with Firebase + Supabase hybrid infrastructure. Transition incrementally into scalable VM-based database systems as platform growth requires advanced infrastructure scaling. Expand cloud database systems modularly as ecosystem demand increases.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white/5 border border-purple-500/10 p-3 rounded-lg mt-2 font-sans">
                <span className="text-purple-400 font-bold block uppercase text-[10px] mb-1">Architectural Performance Gains</span>
                <p className="text-[11px] text-slate-400 m-0 leading-relaxed font-sans">
                  Future cloud database infrastructure may gradually transition from managed backend services into dedicated VM-based database systems. VM-based database systems would provide greater infrastructure control, scalability, performance tuning, and orchestration flexibility.
                </p>
              </div>
            </div>

          </div>

          {/* Sub-section: Updated Hybrid Infrastructure Summary Notes */}
          <div className="bg-slate-900/10 border border-white/5 rounded-xl p-4">
            <h4 className="text-[10px] uppercase font-black tracking-widest text-slate-400 mb-2.5 block font-sans">Ecosystem Core Operating Rules</h4>
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs text-slate-400">
              <div className="bg-white/5 border border-white/5 p-3 rounded-lg space-y-1">
                <span className="text-indigo-400 font-bold block uppercase text-[9px]">1. Authentication & FCM</span>
                <p className="text-[10px] text-slate-500 m-0 leading-relaxed font-sans">Firebase handles authentication, session validation systems, and unified Firebase Cloud Messaging push channels.</p>
              </div>
              <div className="bg-white/5 border border-white/5 p-3 rounded-lg space-y-1">
                <span className="text-indigo-400 font-bold block uppercase text-[9px]">2. Storage & Datastores</span>
                <p className="text-[10px] text-slate-500 m-0 leading-relaxed font-sans">Supabase serves relational database operations, realtime socket exchanges, and safe media storage silos in tandem.</p>
              </div>
              <div className="bg-white/5 border border-white/5 p-3 rounded-lg space-y-1">
                <span className="text-indigo-400 font-bold block uppercase text-[9px]">3. OAuth Integrations</span>
                <p className="text-[10px] text-slate-500 m-0 leading-relaxed font-sans">Discord platform authentication handles Discord bot identities, community bindings, and custom user scopes securely.</p>
              </div>
              <div className="bg-white/5 border border-white/5 p-3 rounded-lg space-y-1">
                <span className="text-indigo-400 font-bold block uppercase text-[9px]">4. Compute Orchestration</span>
                <p className="text-[10px] text-slate-500 m-0 leading-relaxed font-sans font-normal">VM infrastructure encapsulates heavy compute models, keeping database architectures modular, resilient and easy to scale.</p>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 7 - AI STREAMING & VIDEO INFRASTRUCTURE */}
        <section className="space-y-6" id="section-7-ai-streaming-video-infrastructure">
          <div className="flex items-center gap-2 border-b border-white/5 pb-2">
            <Video className="w-5 h-5 text-violet-400" />
            <h2 className="text-lg font-black text-white uppercase tracking-wider font-sans italic m-0">
              07 // AI Streaming & Video Infrastructure
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-4">
              <div className="bg-slate-900/40 border border-white/5 rounded-xl p-5 space-y-4">
                <div className="flex justify-between items-start flex-wrap gap-2">
                  <div>
                    <span className="text-violet-400 text-[10px] font-mono tracking-widest uppercase block mb-1">Scale Rendering Relay</span>
                    <h3 className="text-sm font-black text-white uppercase tracking-wider m-0 font-sans italic">Livepeer Enterprise System</h3>
                  </div>
                  <div className="px-3 py-1 bg-violet-500/15 border border-violet-500/30 rounded-md">
                    <span className="text-violet-400 font-mono text-xs font-black">Enterprise Custom Pricing // $2,500 Min. Annual Commitment</span>
                  </div>
                </div>

                <p className="text-xs text-slate-400 leading-relaxed m-0">
                  Livepeer Enterprise is intended for future large-scale AI media streaming infrastructure. It is not required for early development phases, but acts as the foundation for scaling AI video generation, realtime broadcasting, and instant pipeline distribution. Enterprise pricing uses annual commitment contracts instead of conventional monthly recurring pricing.
                </p>

                <div className="pt-2">
                  <h4 className="text-[10px] uppercase font-black tracking-widest text-slate-400 mb-2">Primary Core Purposes:</h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-400 m-0 p-0 list-none">
                    <li className="flex items-center gap-2"><span className="text-violet-400 font-bold">✦</span> AI video streaming</li>
                    <li className="flex items-center gap-2"><span className="text-violet-400 font-bold">✦</span> GPU transcoding</li>
                    <li className="flex items-center gap-2"><span className="text-violet-400 font-bold">✦</span> Video delivery</li>
                    <li className="flex items-center gap-2"><span className="text-violet-400 font-bold">✦</span> AI media distribution</li>
                    <li className="flex items-center gap-2"><span className="text-violet-400 font-bold">✦</span> Future livestream AI systems</li>
                    <li className="flex items-center gap-2"><span className="text-violet-400 font-bold">✦</span> Realtime AI video pipelines</li>
                  </ul>
                </div>
              </div>

              {/* Volume & Scaling */}
              <div className="bg-slate-900/10 border border-white/5 rounded-xl p-5">
                <h4 className="text-[10px] uppercase font-black tracking-widest text-slate-400 mb-3 block font-sans">Enterprise Plan Information</h4>
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs text-slate-400">
                  <div className="bg-white/5 border border-white/5 p-3 rounded-lg space-y-1">
                    <span className="text-violet-400 font-bold block uppercase text-[10px]">Volume Discounts</span>
                    <p className="text-[11px] text-slate-500 m-0 leading-relaxed">Aggregated bandwidth packages structured for massive asset transfers.</p>
                  </div>
                  <div className="bg-white/5 border border-white/5 p-3 rounded-lg space-y-1">
                    <span className="text-violet-400 font-bold block uppercase text-[10px]">Custom Quote</span>
                    <p className="text-[11px] text-slate-500 m-0 leading-relaxed">Tailored node allocations configured dynamically around stream capacity requirements.</p>
                  </div>
                  <div className="bg-white/5 border border-white/5 p-3 rounded-lg space-y-1">
                    <span className="text-violet-400 font-bold block uppercase text-[10px]">Unlimited Scaling</span>
                    <p className="text-[11px] text-slate-500 m-0 leading-relaxed">Boundless edge server discovery to broadcast generated feeds without pipeline throttling.</p>
                  </div>
                  <div className="bg-white/5 border border-white/5 p-3 rounded-lg space-y-1">
                    <span className="text-violet-400 font-bold block uppercase text-[10px]">Enterprise GPU</span>
                    <p className="text-[11px] text-slate-500 m-0 leading-relaxed">Accelerated video pipeline infrastructure utilizing dedicated physical transcoders.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Features list */}
            <div className="space-y-4">
              <div className="bg-slate-900/40 border border-white/5 rounded-xl p-5 space-y-3 flex flex-col h-full justify-between">
                <div>
                  <div className="flex items-center gap-1.5 mb-2">
                    <Video className="w-4 h-4 text-violet-400" />
                    <h3 className="text-xs font-black text-white uppercase tracking-wider m-0">Livepeer Enterprise Specs</h3>
                  </div>
                  <p className="text-[11px] text-slate-500 leading-relaxed mb-4 m-0">
                    Proprietary and decentralized edge delivery algorithms tailored for modern active AI model outputs.
                  </p>
                  <div className="space-y-2">
                    <div className="bg-white/5 border border-white/5 p-2 rounded flex justify-between items-center text-xs">
                      <div>
                        <span className="text-white font-bold block">AI Video Transcoding</span>
                        <span className="text-[10px] text-slate-500">Realtime render and scale conversions</span>
                      </div>
                    </div>
                    <div className="bg-white/5 border border-white/5 p-2 rounded flex justify-between items-center text-xs">
                      <div>
                        <span className="text-white font-bold block">GPU Accelerated Streaming</span>
                        <span className="text-[10px] text-slate-500">Hardware accelerated media compilation</span>
                      </div>
                    </div>
                    <div className="bg-white/5 border border-white/5 p-2 rounded flex justify-between items-center text-xs">
                      <div>
                        <span className="text-white font-bold block">AI Media Delivery Network</span>
                        <span className="text-[10px] text-slate-500">Decentralized high efficiency CDN node grids</span>
                      </div>
                    </div>
                    <div className="bg-white/5 border border-white/5 p-2 rounded flex justify-between items-center text-xs">
                      <div>
                        <span className="text-white font-bold block">Scalable Livestream Core</span>
                        <span className="text-[10px] text-slate-500">Automated stream orchestration backplanes</span>
                      </div>
                    </div>
                    <div className="bg-white/5 border border-white/5 p-2 rounded flex justify-between items-center text-xs">
                      <div>
                        <span className="text-white font-bold block">Realtime AI Broadcasts</span>
                        <span className="text-[10px] text-slate-500">Instant model-generated broadcast streams</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 8 - FINAL FUTURE ARCHITECTURE */}
        <section className="space-y-6" id="section-8-final-architecture">
          <div className="flex items-center gap-2 border-b border-white/5 pb-2">
            <Network className="w-5 h-5 text-emerald-400" />
            <h2 className="text-lg font-black text-white uppercase tracking-wider font-sans italic m-0">
              08 // Final Future Architecture & Pipeline
            </h2>
          </div>

          <div className="bg-slate-900/40 border border-white/5 rounded-xl p-6 space-y-6">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <span className="text-emerald-400 text-[9px] font-mono tracking-widest uppercase block">Processing Stream Sequence</span>
              <h3 className="text-xs font-black text-white uppercase tracking-wide m-0 font-sans tracking-tight">End-to-End AI Compute Cycles</h3>
              <p className="text-xs text-slate-400 leading-relaxed m-0">
                Below shows the logic routing when users query our bots, web terminals, or integrated API hubs.
              </p>
            </div>

            {/* Workflow Pipeline Graphics */}
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4 relative pt-4">
              
              <div className="bg-slate-950/40 hover:bg-slate-950/60 transition-colors border border-white/5 rounded-xl p-4 flex flex-col justify-between space-y-3 relative group">
                <div className="absolute top-2 right-2 text-[9px] font-mono text-slate-500">01</div>
                <div>
                  <span className="text-[10px] text-cyan-400 font-bold uppercase tracking-wider block mb-1">Step 01</span>
                  <h4 className="text-xs text-white uppercase font-black tracking-wider m-0">User Input</h4>
                </div>
                <p className="text-[11px] text-slate-500 leading-normal m-0 mb-2">
                  Website or Discord request generated.
                </p>
              </div>

              <div className="bg-slate-950/40 hover:bg-slate-950/60 transition-colors border border-white/5 rounded-xl p-4 flex flex-col justify-between space-y-3 relative group">
                <div className="absolute top-2 right-2 text-[9px] font-mono text-slate-500">02</div>
                <div>
                  <span className="text-[10px] text-purple-400 font-bold uppercase tracking-wider block mb-1">Step 02</span>
                  <h4 className="text-xs text-white uppercase font-black tracking-wider m-0">VM 2 — AI Brain</h4>
                </div>
                <p className="text-[11px] text-slate-500 leading-normal m-0 mb-2">
                  Context analysis, Memory retrieval, Prompt generation, Workflow orchestration.
                </p>
              </div>

              <div className="bg-slate-950/40 hover:bg-slate-950/60 transition-colors border border-white/5 rounded-xl p-4 flex flex-col justify-between space-y-3 relative group">
                <div className="absolute top-2 right-2 text-[9px] font-mono text-slate-500">03</div>
                <div>
                  <span className="text-[10px] text-violet-400 font-bold uppercase tracking-wider block mb-1">Step 03</span>
                  <h4 className="text-xs text-white uppercase font-black tracking-wider m-0">VM 3 — GPU</h4>
                </div>
                <p className="text-[11px] text-slate-500 leading-normal m-0 mb-2">
                  Heavy rendering workloads pulled to accelerate media generation.
                </p>
              </div>

              <div className="bg-slate-950/40 hover:bg-slate-950/60 transition-colors border border-white/5 rounded-xl p-4 flex flex-col justify-between space-y-3 relative group">
                <div className="absolute top-2 right-2 text-[9px] font-mono text-slate-500">04</div>
                <div>
                  <span className="text-[10px] text-violet-400 font-bold uppercase tracking-wider block mb-1">Step 04</span>
                  <h4 className="text-xs text-white uppercase font-black tracking-wider m-0">AI Media</h4>
                </div>
                <p className="text-[11px] text-slate-500 leading-normal m-0 mb-2">
                  Image generation, Video generation, Music generation, Voice synthesis.
                </p>
              </div>

              <div className="bg-slate-950/40 hover:bg-slate-950/60 transition-colors border border-white/5 rounded-xl p-4 flex flex-col justify-between space-y-3 relative group">
                <div className="absolute top-2 right-2 text-[9px] font-mono text-slate-500">05</div>
                <div>
                  <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-wider block mb-1">Step 05</span>
                  <h4 className="text-xs text-white uppercase font-black tracking-wider m-0 font-sans italic">Trading Auto</h4>
                </div>
                <p className="text-[11px] text-slate-500 leading-normal m-0 mb-2">
                  Market analysis, Trading workflows, and Exchange API execution cycles.
                </p>
              </div>

              <div className="bg-slate-950/40 hover:bg-slate-950/60 transition-colors border border-white/5 rounded-xl p-4 flex flex-col justify-between space-y-3 relative group">
                <div className="absolute top-2 right-2 text-[9px] font-mono text-slate-500">06</div>
                <div>
                  <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-wider block mb-1">Step 06</span>
                  <h4 className="text-xs text-white uppercase font-black tracking-wider m-0">Final Output</h4>
                </div>
                <p className="text-[11px] text-slate-500 leading-normal m-0 mb-2">
                  Generated AI content, Trading responses, and Automation results returned.
                </p>
              </div>

            </div>
          </div>
        </section>

        {/* SECTION 9 - DEVELOPMENT ROADMAP */}
        <section className="space-y-6" id="section-9-development-roadmap">
          <div className="flex items-center gap-2 border-b border-white/5 pb-2">
            <Activity className="w-5 h-5 text-violet-400" />
            <h2 className="text-lg font-black text-white uppercase tracking-wider font-sans italic m-0">
              09 // Development & Deployment Roadmap
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {roadmap.map((item, idx) => (
              <div key={idx} className="bg-slate-900/40 border border-white/5 rounded-xl p-4 flex flex-col justify-between hover:border-white/10 transition-colors">
                <div>
                  <span className="text-[9px] uppercase font-mono tracking-widest text-slate-500 block mb-1">{item.phase}</span>
                  <h3 className="text-xs font-black text-white uppercase tracking-wider m-0 mb-1 leading-snug">{item.title}</h3>
                  <p className="text-[10px] text-slate-400 font-mono tracking-tight m-0 mb-3">{item.target} // {item.cost}</p>
                </div>
                <div className="space-y-2 mt-4">
                  <span className="text-[9px] text-slate-500 block leading-none font-bold uppercase">{item.complexity}</span>
                  <div className={`px-2 py-0.5 rounded border text-[8px] font-black uppercase text-center ${item.color}`}>
                    {item.status}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 10 — COST BREAKDOWN */}
        <section className="space-y-6" id="section-10-cost-breakdown">
          <div className="flex items-center gap-2 border-b border-white/5 pb-2">
            <DollarSign className="w-5 h-5 text-cyan-400" />
            <h2 className="text-lg font-black text-white uppercase tracking-wider font-sans italic m-0">
              10 // Complete Monthly Cost Projection
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2 space-y-4">
              <div className="bg-slate-900/40 border border-white/5 rounded-xl p-5 space-y-4">
                <h3 className="text-xs font-black text-white uppercase tracking-wider m-0">Infrastructure Ledger</h3>
                
                <div className="space-y-3">
                  <div className="flex justify-between items-center text-xs py-2 border-b border-white/5 bg-cyan-500/5 px-2.5 py-1.5 rounded-lg">
                    <div>
                      <span className="text-cyan-400 font-bold block uppercase text-[11px]">Current Monthly Operations</span>
                      <span className="text-[10px] text-slate-400">Discord Bot VM ($25.00/mo) + Website Backend ($19.99/mo) + Dark Web Monitoring ($1.49/mo) + Clocked Family Plan ($23.99/mo)</span>
                    </div>
                    <span className="font-mono text-cyan-300 font-bold">~$70.47/mo</span>
                  </div>

                  <div className="flex justify-between items-center text-xs py-2 border-b border-white/5 bg-blue-500/5 px-2.5 py-1.5 rounded-lg">
                    <div>
                      <span className="text-blue-400 font-bold block uppercase text-[11px]">Current Annual Services</span>
                      <span className="text-[10px] text-slate-400">grstudios.shop Domain ($35.19/yr) + Business Email ($76.32/yr) + Reach 100 ($11.88/yr)</span>
                    </div>
                    <span className="font-mono text-blue-300 font-bold">~$123.39/yr</span>
                  </div>

                  <div className="flex justify-between items-center text-xs py-2 border-b border-white/5">
                    <div>
                      <span className="text-purple-400 font-bold block uppercase text-[11px]">Future VM 2 Orchestrator</span>
                      <span className="text-[10px] text-slate-500">AI Brain / Orchestration VM</span>
                    </div>
                    <span className="font-mono text-white font-bold">~$45–90/mo</span>
                  </div>

                  <div className="flex justify-between items-center text-xs py-2 border-b border-white/5">
                    <div>
                      <span className="text-violet-400 font-bold block uppercase text-[11px]">Future VM 3 GPU Node</span>
                      <span className="text-[10px] text-slate-500">GPU Media Render Server</span>
                    </div>
                    <span className="font-mono text-white font-bold">~$295.94/mo</span>
                  </div>

                  <div className="flex justify-between items-center text-xs py-2 border-b border-white/5">
                    <div>
                      <span className="text-emerald-400 font-bold block uppercase text-[11px]">Trading Infrastructure</span>
                      <span className="text-[10px] text-slate-500">Trading APIs & Automation Signals</span>
                    </div>
                    <span className="font-mono text-white font-bold">~$20–40/mo</span>
                  </div>

                  <div className="flex justify-between items-center text-xs py-2 border-b border-white/5">
                    <div>
                      <span className="text-indigo-400 font-bold block uppercase text-[11px]">Supabase Backend Infrastructure</span>
                      <span className="text-[10px] text-slate-500">PostgreSQL Database, Realtime & Auth Platform</span>
                    </div>
                    <span className="font-mono text-white font-bold">~$25–100+/mo</span>
                  </div>

                  <div className="flex justify-between items-center text-xs py-2 border-b border-white/5">
                    <div>
                      <span className="text-white font-bold block uppercase text-[11px]">Storage Expansion</span>
                      <span className="text-[10px] text-slate-500">Additional SSD storage block for high capacity systems</span>
                    </div>
                    <span className="font-mono text-white font-bold">~$25–50/mo</span>
                  </div>

                  <div className="flex justify-between items-center text-xs py-2">
                    <div>
                      <span className="text-violet-400 font-bold block uppercase text-[11px]">Future Livepeer Enterprise Infrastructure</span>
                      <span className="text-[10px] text-slate-500">Realtime AI video delivery, GPU transcoding & streaming</span>
                    </div>
                    <span className="font-mono text-white font-bold text-right">Enterprise custom pricing ($2,500 min. annual commitment)</span>
                  </div>
                </div>

              </div>
            </div>

            {/* Projected Cost Panel */}
            <div className="bg-gradient-to-br from-cyan-950/30 to-purple-950/30 border border-white/10 rounded-xl p-5 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <span className="text-[9px] uppercase font-mono tracking-widest text-cyan-400 block font-bold">Summation Core</span>
                <h3 className="text-xs font-black text-white uppercase tracking-wide m-0">Projected Scaling Budget</h3>
                <p className="text-[11px] text-slate-400 leading-relaxed m-0">
                  Detailed scaling estimates broken up by infrastructure class under active runtime processing loads:
                </p>
              </div>

              <div className="space-y-3">
                <div className="p-3 bg-slate-950/60 rounded-lg border border-white/5 space-y-1">
                  <span className="text-[9px] uppercase text-slate-500 font-bold block">1. Standard AI Ecosystem</span>
                  <span className="text-xs text-slate-400 block leading-tight">(Without Enterprise Streaming)</span>
                  <span className="text-md md:text-lg font-mono font-black text-cyan-400">~$455–620+/mo</span>
                </div>

                <div className="p-3 bg-slate-950/60 rounded-lg border border-white/5 space-y-1">
                  <span className="text-[9px] uppercase text-slate-500 font-bold block">2. Enterprise AI Media Ecosystem</span>
                  <span className="text-xs text-slate-400 block leading-tight">(With Livepeer Enterprise)</span>
                  <p className="text-[10px] text-purple-400 font-sans font-bold m-0 leading-tight">
                    Enterprise custom pricing with a $2,500 minimum annual commitment for Livepeer Enterprise infrastructure.
                  </p>
                </div>
              </div>

              <div className="text-[10px] text-slate-500 leading-normal italic m-0">
                Hourly billing scales down compute variables when generative modules sit completely idle.
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 11 — ENTERPRISE INFRASTRUCTURE SCALING WARNINGS */}
        <section className="space-y-6" id="section-11-scaling-warnings">
          <div className="flex items-center gap-2 border-b border-white/5 pb-2">
            <ShieldAlert className="w-5 h-5 text-red-400" />
            <h2 className="text-lg font-black text-white uppercase tracking-wider font-sans italic m-0">
              11 // Enterprise Infrastructure Scaling Warnings
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2 bg-slate-900/40 border border-white/10 rounded-xl p-5 space-y-4">
              <h3 className="text-xs font-black text-white uppercase tracking-wider m-0">Critical Scaling Vectors</h3>
              <ul className="space-y-3 p-0 m-0 list-none text-xs text-slate-400">
                <li className="flex items-start gap-2.5">
                  <span className="text-red-400 font-bold mt-0.5">✕</span>
                  <div>
                    <strong className="text-slate-200">Rapid Media Cost Scaling:</strong> AI media generation infrastructure scales extremely rapidly in cost.
                  </div>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-red-400 font-bold mt-0.5">✕</span>
                  <div>
                    <strong className="text-slate-200">High GPU Overhead:</strong> GPU rendering is one of the most expensive AI workloads.
                  </div>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-red-400 font-bold mt-0.5">✕</span>
                  <div>
                    <strong className="text-slate-200">Enterprise Video Demands:</strong> Realtime AI video streaming requires enterprise-grade infrastructure.
                  </div>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-red-400 font-bold mt-0.5">✕</span>
                  <div>
                    <strong className="text-slate-200">Memory Database Expansion:</strong> Database scaling becomes increasingly expensive with persistent AI memory systems.
                  </div>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-red-400 font-bold mt-0.5">✕</span>
                  <div>
                    <strong className="text-slate-200">Storage Accumulation:</strong> AI-generated media storage expands rapidly over time.
                  </div>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-red-400 font-bold mt-0.5">✕</span>
                  <div>
                    <strong className="text-slate-200">Runtime Optimization Requirements:</strong> Enterprise AI ecosystems require careful runtime optimization and scaling management.
                  </div>
                </li>
              </ul>
            </div>

            {/* Highlighted Warning Card */}
            <div className="bg-red-500/5 border border-red-500/10 rounded-xl p-5 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <span className="text-[10px] text-red-400 font-mono font-bold uppercase tracking-wider block">Risk Declaration</span>
                <h3 className="text-xs font-black text-white uppercase m-0">Inherent Scaling Risk</h3>
              </div>
              <p className="text-xs text-slate-300 italic font-medium leading-relaxed m-0 border-l-2 border-red-500 pl-3 py-1 bg-red-500/5 rounded-r">
                “Enterprise AI ecosystems can rapidly scale into enterprise-level infrastructure environments if not carefully optimized.”
              </p>
              <div className="text-[10px] text-slate-500 italic">
                Architectural audits must occur prior to deployment scaling phases.
              </div>
            </div>
          </div>
        </section>

      </div>
    </LegalPage>
  );
}
