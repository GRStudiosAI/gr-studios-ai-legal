import React from 'react';
import LegalPage from '../components/LegalPage';

export default function DiscordTerms() {
  const effectiveDate = "June 10, 2026";

  return (
    <LegalPage 
      title="Discord Bot Terms of Service" 
      lastUpdated={effectiveDate} 
      version="1.0.0-DS-TOS"
    >
      <section className="space-y-4 border-b border-white/5 pb-8">
        <h2 className="text-xl font-bold text-cyber-purple uppercase italic">1. Acceptance of Terms</h2>
        <p>
          By inviting or using this Discord bot, you agree to these Terms of Service. If you do not agree, you should discontinue use of the bot and remove it from your server.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-bold text-cyber-purple uppercase italic">2. Use of the Bot</h2>
        <p>
          You agree to use the bot in compliance with Discord's Terms of Service, Community Guidelines, and all applicable laws. You must not use the bot to engage in harassment, spam, abuse, or other unlawful activities.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-bold text-cyber-purple uppercase italic">3. Data Usage</h2>
        <p>
          The bot may process information necessary to provide its functionality, such as Discord user IDs, server IDs, channel IDs, commands, and configuration settings. The bot does not permanently store unnecessary user data and does not sell personal information.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-bold text-cyber-purple uppercase italic">4. Availability</h2>
        <p>
          The bot is provided on an "as is" and "as available" basis. We do not guarantee uninterrupted service, uptime, or that all features will always be available.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-bold text-cyber-purple uppercase italic">5. Prohibited Use</h2>
        <p>
          Users may not attempt to exploit, reverse engineer, disrupt, overload, or misuse the bot or its services. Abuse may result in restricted access or removal from servers.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-bold text-cyber-purple uppercase italic">6. Limitation of Liability</h2>
        <p>
          To the maximum extent permitted by law, we are not liable for any indirect, incidental, or consequential damages arising from the use or inability to use the bot.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-bold text-cyber-purple uppercase italic">7. Changes to the Service</h2>
        <p>
          We may update, modify, suspend, or discontinue features of the bot at any time without prior notice.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-bold text-cyber-purple uppercase italic">8. Changes to These Terms</h2>
        <p>
          These Terms of Service may be updated from time to time. Continued use of the bot after changes are published constitutes acceptance of the revised terms.
        </p>
      </section>

      <section className="space-y-4 border-t border-white/5 pt-8">
        <h2 className="text-xl font-bold text-cyber-purple uppercase italic">9. Contact</h2>
        <div className="p-4 bg-white/5 border border-white/10 rounded-lg">
          <p className="font-bold text-white uppercase tracking-wider">Legal Advisory Node</p>
          <p className="text-sm text-slate-400 mt-2">
            If you have questions regarding these Terms of Service, please contact us through the contact information provided on our website or support server:
          </p>
          <p className="text-xs text-cyan-400 mt-1 font-mono uppercase tracking-widest">
            <a href="mailto:support@grstudios.shop" className="hover:text-white transition-colors">support@grstudios.shop</a>
          </p>
        </div>
      </section>

      <section className="pt-8 text-center text-slate-600 text-[10px] uppercase tracking-[0.3em]">
        <p>© {new Date().getFullYear()} GR Studios AI • Service Protection Protocol</p>
      </section>
    </LegalPage>
  );
}
