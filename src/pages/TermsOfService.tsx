import LegalPage from '../components/LegalPage';

export default function TermsOfService() {
  return (
    <LegalPage title="Terms of Service" lastUpdated="May 20, 2026" version="2.1.0-CORE" docId="terms-of-service">
      <section className="space-y-4 border-b border-white/5 pb-8">
        <h1 className="text-2xl font-black text-white uppercase tracking-tighter italic">GR Studios AI Terms of Service</h1>
        <p className="text-slate-300">
          Welcome to the GR Studios AI network.
        </p>
        <p className="text-slate-400 text-sm">
          These Terms of Service govern access to and usage of GR Studios AI systems, infrastructure, cloud relays, digital services, wearable ecosystems, MediaStore environments, and connected platform technologies.
        </p>
        <div className="p-4 bg-cyber-purple/5 border border-cyber-purple/20 rounded-xl mt-4">
          <p className="text-[10px] text-cyber-purple font-bold uppercase mb-2 italic tracking-widest underline decoration-cyber-purple/20 underline-offset-4 font-mono">Platform_Relay_Notice:</p>
          <p className="text-[10px] text-slate-400 leading-relaxed uppercase tracking-wider font-mono">
            CERTAIN_GR_STUDIOS_AI_PLATFORMS_MAY_MAINTAIN_SEPARATE: [TERMS_OF_SERVICE] / [PRIVACY_POLICIES] / [REFUND_POLICIES] / [DMCA_SYSTEMS] / [USAGE_POLICIES] / [CREATOR_GUIDELINES]
          </p>
        </div>
      </section>

      <div className="space-y-12 py-8">
        <section className="space-y-4">
          <h2 className="text-xl font-bold text-cyber-purple uppercase italic tracking-wider">01. Neural_Acceptance</h2>
          <p className="text-slate-400">
            By accessing GR Studios AI systems, services, or relay infrastructure, you acknowledge and agree to these Terms of Service. If you do not agree, you must discontinue all access immediately.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-bold text-cyber-purple uppercase italic tracking-wider">02. Platform_Scope</h2>
          <p className="text-slate-400">
            These Terms apply to core infrastructure, authentication systems, cloud relays, and wearable ecosystems. Users are responsible for reviewing applicable policies for each specific service.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-bold text-cyber-purple uppercase italic tracking-wider">03. Agent_Conduct</h2>
          <div className="p-4 bg-red-950/10 border border-red-500/20 rounded-xl">
            <p className="text-[10px] text-red-400 font-bold uppercase tracking-widest mb-2 font-mono italic underline decoration-red-500/20 underline-offset-4">Prohibited Activities:</p>
            <p className="text-[9px] text-slate-500 uppercase leading-relaxed font-mono">
              UNAUTHORIZED_ACCESS // INFRASTRUCTURE_ATTACKS // CREDENTIAL_ABUSE // DATA_EXTRACTION // COPYRIGHT_INFRINGEMENT // MALICIOUS_PAYLOADS
            </p>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-bold text-cyber-purple uppercase italic tracking-wider">04. Binary_Purity_Protocols</h2>
          <p className="text-slate-400">
            GR Studios AI maintains strict platform integrity standards. Prohibited content categories include:
          </p>
          <div className="flex flex-wrap gap-2">
            {[
              "No_NSFW_Games", "No_Porn", "No_Explicit_Content", "No_Gore", "No_Hate_Speech", "No_Malware", "No_Doxxing", "No_Illegal_Content"
            ].map(protocol => (
              <span key={protocol} className="px-2 py-1 border border-red-500/30 text-[9px] font-mono text-red-400 font-bold uppercase tracking-tighter">
                {protocol}
              </span>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-bold text-cyber-purple uppercase italic tracking-wider">05. Intellectual_Property</h2>
          <p className="text-slate-400">
            All GR Studios AI branding, technologies, and proprietary digital assets remain protected intellectual property. Unauthorized replication or reverse engineering is strictly prohibited.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-bold text-cyber-purple uppercase italic tracking-wider">06. User_Content_Rights</h2>
          <p className="text-slate-400">
            Users retain content ownership but grant GR Studios AI a limited license to host, cache, synchronize, and relay content for operational purposes.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-bold text-cyber-purple uppercase italic tracking-wider">07. Platform_Modifications</h2>
          <p className="text-slate-500 text-xs italic">
            We reserve the right to modify infrastructure, suspend systems, or remove content without notice for stability and security reasons.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-bold text-cyber-purple uppercase italic tracking-wider">08. Third-Party_Systems</h2>
          <p className="text-slate-500 text-[10px] uppercase font-mono">
            CLOUD_PROVIDERS // PAYMENT_PROCESSORS // CDN_SERVICES // AUTH_SYSTEMS // EXTERNAL_APIS
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-bold text-cyber-purple uppercase italic tracking-wider">09. Limitation_of_Liability</h2>
          <p className="text-slate-400 text-xs italic border-l border-white/10 pl-4 py-2">
            Services are provided "AS IS". GR Studios AI shall not be liable for data loss, relay interruptions, or infrastructure failures.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-bold text-cyber-purple uppercase italic tracking-wider">10. Enforcement</h2>
          <p className="text-slate-400">
            We reserve the right to suspend accounts or terminate relays violating platform rules or legal requirements.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-bold text-cyber-purple uppercase italic tracking-wider">11. Regional_Compliance</h2>
          <p className="text-slate-400 italic text-sm">
            Users are responsible for ensuring compliance with local laws and regional platform restrictions.
          </p>
        </section>

        <div className="p-4 bg-white/5 border border-white/10 rounded-lg">
          <p className="font-bold text-white uppercase tracking-wider text-center">GR Studios AI</p>
          <p className="text-[10px] text-slate-500 italic mt-1 uppercase text-center tracking-[0.5em]">Relay_Agreement_Active</p>
        </div>

        <section className="space-y-4 pt-4 border-t border-white/5">
          <h2 className="text-xl font-bold text-white uppercase italic tracking-wider">Agreement</h2>
          <p className="text-slate-500 text-xs italic text-center">
            By accessing or using GR Studios AI systems, services, infrastructure, or connected digital platforms, you acknowledge that you have reviewed and agreed to these Terms of Service.
          </p>
        </section>
      </div>
    </LegalPage>
  );
}

