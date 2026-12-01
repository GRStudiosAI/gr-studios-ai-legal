import React from 'react';
import LegalPage from '../components/LegalPage';

export default function DiscordPrivacy() {
  const lastUpdated = new Date().toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  });

  return (
    <LegalPage 
      title="Privacy Policy for Discord Bots" 
      lastUpdated={lastUpdated} 
      version="1.0.0-DS"
    >
      <section className="space-y-4 border-b border-white/5 pb-8">
        <p>
          This Privacy Policy applies to all Discord bots and related services operated through this website (collectively, "our bots"). We are committed to protecting your privacy and ensuring that your data is handled securely and transparently.
        </p>
        <p>
          By adding our bots to your Discord server or interacting with them, you agree to the data practices described in this policy.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-bold text-cyber-purple uppercase italic">Data We Collect</h2>
        <p>
          Our bots collect and process only the minimum data necessary to provide their features and maintain security. This may include:
        </p>
        <ul className="list-disc pl-5 space-y-2 marker:text-cyan-500">
          <li><strong>Discord User IDs:</strong> To identify users and associate settings or permissions.</li>
          <li><strong>Discord Server (Guild) IDs:</strong> To identify servers and store per-server configurations.</li>
          <li><strong>Channel IDs:</strong> To determine where commands are executed or where to send messages.</li>
          <li><strong>Message IDs:</strong> When required for specific bot features such as reaction roles or moderation logs.</li>
          <li><strong>Slash Commands and Interactions:</strong> Data about the commands you run and how you interact with bot components.</li>
          <li><strong>Server Configuration Settings:</strong> Any custom settings or preferences you configure within the bot.</li>
          <li><strong>Technical Logs:</strong> Information necessary for debugging, security auditing, or abuse prevention.</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-bold text-cyber-purple uppercase italic">How We Use Data</h2>
        <p>
          The data we collect is used solely for the following purposes:
        </p>
        <ul className="list-disc pl-5 space-y-2 marker:text-cyan-500">
          <li>To provide and maintain bot functionality.</li>
          <li>To store and manage individual server settings and preferences.</li>
          <li>To improve the reliability and performance of our services.</li>
          <li>To prevent abuse, spam, and unauthorized access.</li>
          <li>To comply with legal obligations or respond to valid legal requests.</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-bold text-cyber-purple uppercase italic">Data Sharing and Disclosure</h2>
        <p>
          Your privacy is important to us. We adhere to the following principles regarding your data:
        </p>
        <ul className="list-disc pl-5 space-y-2 marker:text-red-500">
          <li><strong>No Sale of Data:</strong> We do not sell, rent, or trade user data to third parties.</li>
          <li><strong>Limited Sharing:</strong> We do not share data with third parties except when necessary to operate the service (e.g., hosting providers) or when required by law.</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-bold text-cyber-purple uppercase italic">Data Retention and Deletion</h2>
        <p>
          We retain data only for as long as it is necessary to provide the services requested or as required for security and legal purposes. 
        </p>
        <p>
          Data may be deleted when:
        </p>
        <ul className="list-disc pl-5 space-y-2 marker:text-cyan-500">
          <li>The bot is removed from a server (automated cleanup of server-specific data).</li>
          <li>A user or server administrator requests data deletion.</li>
          <li>The data is no longer needed for any of the purposes listed above.</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-bold text-cyber-purple uppercase italic">Security Safeguards</h2>
        <p>
          We implement reasonable technical and organizational safeguards to protect the information we store. This includes access controls, encryption where appropriate, and regular security reviews. 
        </p>
        <p className="italic text-slate-500">
          However, please be aware that no system can guarantee absolute security. We cannot guarantee the 100% security of any information transmitted over the internet or Discord.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-bold text-cyber-purple uppercase italic">Third-Party Interactions</h2>
        <p>
          Our bots operate through the Discord platform. Use of our bots is also subject to Discord's own Privacy Policy and Terms of Service. 
        </p>
        <p>
          In some cases, our bots may interact with other third-party services (for example, to fetch external data). Each of these services has its own privacy practices, which we do not control.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-bold text-cyber-purple uppercase italic">User Rights</h2>
        <p>
          Users may request information about the data we have stored related to their Discord account or server. You may also request the deletion of such data where applicable.
        </p>
      </section>

      <section className="space-y-4 border-t border-white/5 pt-8">
        <h2 className="text-xl font-bold text-cyber-purple uppercase italic">Contact Us</h2>
        <div className="p-4 bg-white/5 border border-white/10 rounded-lg">
          <p className="font-bold text-white uppercase tracking-wider">Privacy & Legal Inquiry Node</p>
          <p className="text-sm text-slate-400 mt-2">
            For privacy-related questions or data requests, please contact us at:
          </p>
          <p className="text-xs text-cyan-400 mt-1 font-mono uppercase tracking-widest">
            <a href="mailto:support@grstudios.shop" className="hover:text-white transition-colors">support@grstudios.shop</a>
          </p>
        </div>
      </section>

      <section className="pt-8 text-center text-slate-600 text-[10px] uppercase tracking-[0.3em]">
        <p>© {new Date().getFullYear()} GR Studios AI • Privacy Integrity Protocol</p>
      </section>
    </LegalPage>
  );
}
