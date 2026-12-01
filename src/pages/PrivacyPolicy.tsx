import {Link} from 'react-router-dom';
import LegalPage from '../components/LegalPage';
import { useBranding } from '../contexts/BrandingContext';

export default function PrivacyPolicy() {
  return (
    <LegalPage title="Privacy Policy" lastUpdated="May 20, 2026" version="2.1.0-SECURE" docId="privacy-policy">
      <section className="space-y-4 border-b border-white/5 pb-8">
        <h1 className="text-2xl font-black text-white uppercase tracking-tighter italic">GR Studios AI Privacy Policy</h1>
        <p className="text-slate-300">
          GR Studios AI ("we," "our," or "us") values privacy, digital security, and relay integrity across all connected GR Studios AI systems and infrastructure layers.
        </p>
        <p className="text-slate-400">
          This Privacy Policy governs the core operational privacy standards of the GR Studios AI ecosystem including:
        </p>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-[10px] text-slate-500 font-mono uppercase">
          <li>- platform_infrastructure</li>
          <li>- authentication_systems</li>
          <li>- cloud_relays</li>
          <li>- digital_services</li>
          <li>- account_systems</li>
          <li>- connected_platform_environments</li>
        </ul>
        <div className="p-4 bg-cyber-cyan/5 border border-cyber-cyan/20 rounded-xl mt-4">
          <p className="text-[10px] text-cyber-cyan font-bold uppercase mb-2 italic tracking-widest underline decoration-cyber-cyan/20 underline-offset-4 font-mono">Platform_Relay_Notice:</p>
          <p className="text-[10px] text-slate-400 leading-relaxed uppercase tracking-wider font-mono">
            SPECIFIC_GR_STUDIOS_AI_SERVICES_MAY_MAINTAIN_SEPARATE: [PRIVACY_POLICIES] / [TERMS_OF_SERVICE] / [REFUND_POLICIES] / [DMCA_SYSTEMS] / [USAGE_POLICIES] / [CREATOR_GUIDELINES]
          </p>
        </div>
      </section>

      <div className="space-y-12 py-8">
        <section className="space-y-4">
          <h2 className="text-xl font-bold text-cyber-cyan uppercase italic tracking-wider">01. Data_Collection_Protocols</h2>
          <p className="text-slate-400">
            Depending on platform functionality and authorized services used, GR Studios AI may access limited information including:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2 text-[10px] text-slate-500 font-mono uppercase">
            <li>// AUTHENTICATION_IDENTIFIERS</li>
            <li>// DISPLAY_NAMES</li>
            <li>// ACCOUNT_METADATA</li>
            <li>// DEVICE_COMPATIBILITY</li>
            <li>// UPLOAD_ACTIVITY</li>
            <li>// SESSION_DIAGNOSTICS</li>
            <li>// CLOUD_SYNC_DATA</li>
            <li>// SUPPORT_TRANSMISSIONS</li>
            <li>// SYSTEM_TELEMETRY</li>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-bold text-cyber-cyan uppercase italic tracking-wider">02. Information_We_Do_Not_Sell</h2>
          <p className="text-slate-400">
            GR Studios AI does not knowingly sell personal user information to advertisers, unauthorized third parties, or external data brokers.
          </p>
          <div className="p-4 bg-white/5 border border-white/10 rounded-xl">
             <p className="text-[10px] text-slate-500 uppercase leading-relaxed font-mono">
               NON_COLLECTED_DATA: BANKING_CREDENTIALS // PRIVATE_FILES // UNAUTHORIZED_COMMUNICATIONS // LOCATION_HISTORY // BIOMETRIC_RECORDS
             </p>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-bold text-cyber-cyan uppercase italic tracking-wider">03. Privacy_Encryption</h2>
          <div className="flex items-center gap-4 p-4 bg-slate-900/50 border border-white/5 rounded-xl">
             <div className="w-12 h-12 bg-cyber-cyan/10 rounded-full flex items-center justify-center border border-cyber-cyan/30">
               <span className="text-[10px] text-cyber-cyan font-black">256</span>
             </div>
             <div>
               <p className="text-xs font-bold text-white uppercase tracking-widest font-mono italic">Relay_Protocol: AES-256-GCM</p>
               <p className="text-[10px] text-slate-500 uppercase font-mono tracking-tighter mt-1">Modern encryption and infrastructure safeguards active.</p>
             </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-bold text-cyber-cyan uppercase italic tracking-wider">04. Data_Extraction</h2>
          <p className="text-slate-400 text-sm">
            We collect minimal digital identifiers necessary for authentication including email, display name, and avatar identifiers.
          </p>
          <p className="text-[10px] text-slate-600 italic uppercase font-mono">// We do not scrape neural pathways for unbroadcasted thoughts.</p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-bold text-cyber-cyan uppercase italic tracking-wider">05. Storage_Protocols</h2>
          <p className="text-slate-400 text-sm italic">
            Data may be stored within distributed cloud infrastructure protected by layered security systems and encrypted relay protocols.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-bold text-cyber-cyan uppercase italic tracking-wider">06. Proxy_Access</h2>
          <p className="text-slate-400">
            We may disclose limited information only when legally required, responding to authorized legal requests, or protecting relay security.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-bold text-cyber-cyan uppercase italic tracking-wider">07. Platform-Specific_Legal_Frameworks</h2>
          <p className="text-slate-400">
            Different GR Studios AI services may operate under separate legal systems. Users are responsible for reviewing individual policies associated with specific services.
          </p>
          <div className="flex flex-wrap gap-2 pt-2">
            {[
              "WEARABLES", "MEDIASTORE", "STREAMING", "CLOUDSYNC", "CREATOR_RELAY"
            ].map(type => (
              <span key={type} className="px-2 py-1 bg-white/5 border border-white/10 text-[9px] font-mono text-slate-400 font-bold uppercase tracking-widest">
                // {type}_HUB
              </span>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-bold text-cyber-cyan uppercase italic tracking-wider">08. Agent_Rights</h2>
          <p className="text-slate-400 text-xs italic">
            Users maintain the right to request account deletion, relay termination, access review, and authorized data removal.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-bold text-cyber-cyan uppercase italic tracking-wider">09. Third-Party_Systems</h2>
          <p className="text-slate-500 text-[10px] uppercase font-mono">
            INTERACTION_NODES: CLOUD_PROVIDERS // PAYMENT_PROCESSORS // AUTH_SERVICES // CDN_SYSTEMS // EXTERNAL_APIS
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-bold text-cyber-cyan uppercase italic tracking-wider">10. Children&apos;s_Privacy_Protocol</h2>
          <p className="text-slate-400">
            Our platform and services are not intentionally designed for or directed at children. We do not knowingly collect, retain, or process personal information from children under the age of 13.
          </p>
          <p className="text-slate-400">
            For services that may access or display media, files, or watch faces, any media files accessed by the application remain strictly on the user&apos;s local device and are not uploaded or transmitted to our servers unless the user explicitly initiates a cloud synchronization or sharing action.
          </p>
          <p className="text-slate-400">
            If we discover that personal information from a child under the age of 13 has been collected inadvertently, we will verify and purge this data from our systems immediately. To request the removal of any such information, or if you believe child personal data has been processed by us, please contact us at <span className="text-cyber-pink font-semibold">support@grstudios.shop</span> for immediate deletion and purging protocols under COPPA guidelines.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-bold text-cyber-cyan uppercase italic tracking-wider">11. Security_and_Relay_Integrity</h2>
          <p className="text-slate-400 text-xs border-l-2 border-cyber-cyan/30 pl-4">
            GR Studios AI implements technical safeguards intended to maintain platform stability and relay integrity. However, no absolute security guarantee can be provided.
          </p>
        </section>

        <div className="p-4 bg-white/5 border border-white/10 rounded-lg">
          <p className="font-bold text-white uppercase tracking-wider text-center">GR Studios AI</p>
          <p className="text-[10px] text-slate-500 italic mt-1 uppercase text-center tracking-[0.5em]">Privacy_Guaranteed</p>
        </div>

        <section className="space-y-4 pt-4 border-t border-white/5">
          <h2 className="text-xl font-bold text-white uppercase italic tracking-wider">Agreement</h2>
          <p className="text-slate-500 text-xs italic text-center">
            By accessing or using GR Studios AI systems, services, or connected digital infrastructure, you acknowledge that you have reviewed and agreed to this Privacy Policy.
          </p>
        </section>
      </div>
      <p><Link to="/music/data-deletion" className="text-cyan-300 underline">Request GR Music account or data deletion</Link></p>
    </LegalPage>
  );
}
