import { BookOpen, Headphones, Smartphone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useBranding } from '../contexts/BrandingContext';

export default function About() {
  const { branding: { content: { about } } } = useBranding();

  return (
    <article className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6 md:py-20">
      <p className="mb-4 font-display text-sm font-bold uppercase tracking-widest text-cyber-purple">Legal &amp; Support Center</p>
      <h1 className="mb-6 text-3xl font-black text-white sm:text-5xl">About GR Legal</h1>
      <p className="mb-4 max-w-3xl text-lg leading-relaxed text-gray-300">{about.hero}</p>
      <p className="mb-10 max-w-3xl leading-relaxed text-gray-400">{about.mission}</p>

      <section aria-label="Sites and policies" className="mb-10 grid gap-4 sm:grid-cols-3">
        <div className="glass-panel rounded-xl p-6">
          <Headphones aria-hidden="true" className="mb-4 text-cyber-cyan" />
          <h2 className="mb-2 text-xl font-bold">GR Music</h2>
          <p className="mb-4 text-gray-400">Policies and help for the music website and apps.</p>
          <ul className="space-y-2">
            <li><Link className="text-cyber-cyan underline" to="/music/privacy">Privacy policy</Link></li>
            <li><Link className="text-cyber-cyan underline" to="/music/refund-request">Request a refund</Link></li>
            <li><Link className="text-cyber-cyan underline" to="/music/data-deletion">Request account or data deletion</Link></li>
          </ul>
        </div>
        <div className="glass-panel rounded-xl p-6">
          <Smartphone aria-hidden="true" className="mb-4 text-cyber-cyan" />
          <h2 className="mb-2 text-xl font-bold">GR Studios App Store</h2>
          <p className="mb-4 text-gray-400">Browse Android apps and watch faces on the App Store.</p>
          <a className="text-cyber-cyan underline" href="https://appstore.grstudios.shop/">Visit the App Store</a>
        </div>
        <div className="glass-panel rounded-xl p-6">
          <BookOpen aria-hidden="true" className="mb-4 text-cyber-cyan" />
          <h2 className="mb-2 text-xl font-bold">GR Studios Docs</h2>
          <p className="mb-4 text-gray-400">Browse product documentation and guides on the Docs site.</p>
          <a className="text-cyber-cyan underline" href="https://about.grstudios.shop/wiki">Visit Docs</a>
        </div>
      </section>

      <section className="glass-panel mb-4 rounded-xl p-6">
        <h2 className="mb-2 text-xl font-bold">GR Studios streaming platform</h2>
        <p className="leading-relaxed text-gray-400">The streaming platform is currently offline. Its relaunch is coming soon.</p>
      </section>

      <section className="glass-panel rounded-xl p-6">
        <h2 className="mb-2 text-xl font-bold">Contact GR Studios AI</h2>
        <p className="mb-4 leading-relaxed text-gray-400">{about.commitment}</p>
        <a className="text-cyber-cyan underline" href="mailto:support@grstudios.shop">Email GR Studios AI</a>
      </section>
    </article>
  );
}

