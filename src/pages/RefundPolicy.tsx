import {Link} from 'react-router-dom';
import LegalPage from '../components/LegalPage';

export default function RefundPolicy() {
  return (
    <LegalPage title="Refund Policy" lastUpdated="May 20, 2026" version="2.1.0-PAY" docId="refund-policy">
      <p className="mb-6"><Link className="text-cyan-300 underline" to="/music/refund-request">Request a GR Music refund</Link></p>
      <section className="space-y-4 border-b border-white/5 pb-8">
        <h1 className="text-2xl font-black text-white uppercase tracking-tighter italic">GR Studios AI Refund Policy</h1>
        <p className="text-slate-300">
          Welcome to the GR Studios AI Refund Protocol Network.
        </p>
        <p className="text-slate-400 text-sm">
          This Refund Policy governs refund eligibility, digital transaction procedures, relay commerce systems, and billing-related operations associated with GR Studios AI infrastructure, services, wearable ecosystems, MediaStore systems, and connected digital platforms.
        </p>
      </section>

      <div className="space-y-12 py-8">
        <section className="space-y-4">
          <h2 className="text-xl font-bold text-cyber-pink uppercase italic tracking-wider">01. Digital_Transaction_Notice</h2>
          <p className="text-slate-400">
            Due to the digital nature of transmitted services and products, refund eligibility may become limited once content has been:
          </p>
          <div className="p-4 bg-red-950/20 border border-red-500/30 rounded-xl flex flex-wrap gap-x-4 gap-y-2 text-[10px] text-red-400 font-mono font-bold uppercase">
            <span>// DOWNLOADED</span>
            <span>// ACCESSED</span>
            <span>// ACTIVATED</span>
            <span>// SYNCED</span>
            <span>// STREAMED</span>
            <span>// TRANSMITTED</span>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-bold text-cyber-pink uppercase italic tracking-wider">02. Platform-Specific_Refund_Systems</h2>
          <p className="text-slate-400">
            Different GR Studios AI services may maintain separate refund procedures depending on platform category and service type.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 pt-2">
            {[
              "MEDIASTORE", "WATCHFACES", "CREATOR_HUB", "CLOUDSYNC", "STREAMING", "SUBSCRIPTIONS"
            ].map(type => (
              <div key={type} className="px-2 py-2 bg-white/5 border border-white/10 text-[9px] font-mono text-slate-500 text-center uppercase tracking-tighter">
                {type}_PROTOCOLS
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-bold text-cyber-pink uppercase italic tracking-wider">03. Third-Party_Processing</h2>
          <p className="text-slate-500 text-xs italic">
            Certain transactions may be processed through payment processors or external digital storefronts which operate independently under their own policies.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-bold text-cyber-pink uppercase italic tracking-wider">04. Refund_Eligibility</h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[10px] text-slate-400 uppercase font-mono tracking-widest">
            <li className="flex items-center gap-2 font-bold"><span className="w-1 h-1 bg-cyber-pink rounded-full"></span> transaction_timing</li>
            <li className="flex items-center gap-2 font-bold"><span className="w-1 h-1 bg-cyber-pink rounded-full"></span> service_usage</li>
            <li className="flex items-center gap-2 font-bold"><span className="w-1 h-1 bg-cyber-pink rounded-full"></span> tech_compatibility</li>
            <li className="flex items-center gap-2 font-bold"><span className="w-1 h-1 bg-cyber-pink rounded-full"></span> unauthorized_access</li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-bold text-cyber-pink uppercase italic tracking-wider">05. Technical_Failure_Protocols</h2>
          <p className="text-slate-400 text-xs border-l-2 border-white/10 pl-4 py-2">
            Refund review may occur in cases of repeated relay synchronization failures or infrastructure errors preventing access to authorized content.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-bold text-cyber-pink uppercase italic tracking-wider">06. Unauthorized_Transactions</h2>
          <p className="text-slate-400 text-xs">
            Immediately secure authentication credentials and contact your payment provider if you detect unauthorized transaction activity.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-bold text-cyber-pink uppercase italic tracking-wider">07. Unsupported_Configurations</h2>
          <p className="text-slate-500 text-xs italic">
            GR Studios AI is not responsible for issues caused by unsupported hardware, outdated operating systems, or unauthorized platform modifications.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-bold text-cyber-pink uppercase italic tracking-wider">08. Fraud_and_Abuse_Prevention</h2>
          <div className="p-4 bg-red-950/10 border border-red-500/20 rounded-xl">
             <p className="text-[10px] text-red-500 font-bold uppercase tracking-[0.3em] mb-1">Alert // Abuse_Detection_System:</p>
             <p className="text-[10px] text-slate-500 uppercase leading-relaxed font-mono">
               CHARGEBACK_ABUSE // TRANSACTION_MANIPULATION // PERMANENT_PLATFORM_BAN_RISK
             </p>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-bold text-cyber-pink uppercase italic tracking-wider">09. Regional_Compliance</h2>
          <p className="text-slate-400 text-xs italic">
            Refund rights and digital commerce protections may vary depending on local laws and regional regulations.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-bold text-cyber-pink uppercase italic tracking-wider">10. Policy_Modifications</h2>
          <p className="text-slate-400 text-sm">
            GR Studios AI may periodically revise refund systems and billing protocols. Updated versions will be published within the Legal Portal.
          </p>
        </section>

        <div className="p-4 bg-white/5 border border-white/10 rounded-lg">
          <p className="font-bold text-white uppercase tracking-wider text-center">GR Studios AI</p>
          <p className="text-[10px] text-slate-500 italic mt-1 uppercase text-center tracking-[0.5em]">Refund_Contact_Relay_Active</p>
        </div>

        <section className="space-y-4 pt-4 border-t border-white/5">
          <h2 className="text-xl font-bold text-white uppercase italic tracking-wider">Agreement</h2>
          <p className="text-slate-500 text-xs italic text-center">
            By purchasing, accessing, downloading, synchronizing, streaming, or using GR Studios AI systems or services, you acknowledge that you have reviewed and agreed to this Refund Policy.
          </p>
        </section>
      </div>
    </LegalPage>
  );
}
