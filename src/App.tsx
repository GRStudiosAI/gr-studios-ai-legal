/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import About from './pages/About';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsOfService from './pages/TermsOfService';
import Support from './pages/Support';
import DMCAPolicy from './pages/DMCAPolicy';
import RefundPolicy from './pages/RefundPolicy';
import AcceptableUsePolicy from './pages/AcceptableUsePolicy';
import Contact from './pages/Contact';
import MusicDataDeletion from './pages/MusicDataDeletion';
import MusicPolicy from './pages/MusicPolicy';
import MusicRefundRequest from './pages/MusicRefundRequest';
import MusicPolicySummary from './pages/MusicPolicySummary';
import AIDocs from './pages/AIDocs';
import DocsRedirect from './pages/DocsRedirect';
import DiscordPrivacy from './pages/DiscordPrivacy';
import DiscordTerms from './pages/DiscordTerms';
import { BrandingProvider } from './contexts/BrandingContext';

import ScrollToTop from './components/ScrollToTop';

export default function App() {
  return (
      <BrandingProvider>
        <Router>
          <ScrollToTop />
          <Layout>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/privacy" element={<PrivacyPolicy />} />
              <Route path="/terms" element={<TermsOfService />} />
                <Route path="/support" element={<Support />} />
                <Route path="/dmca" element={<DMCAPolicy />} />
                <Route path="/refund" element={<RefundPolicy />} />
                <Route path="/aup" element={<AcceptableUsePolicy />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/music/policy-requirements" element={<MusicPolicySummary />} />
                <Route path="/music/data-deletion" element={<MusicDataDeletion />} />
                <Route path="/music/terms" element={<MusicPolicy kind="terms" />} />
                <Route path="/music/privacy" element={<MusicPolicy kind="privacy" />} />
                <Route path="/music/refund" element={<MusicPolicy kind="refund" />} />
                <Route path="/music/refunds" element={<MusicPolicy kind="refund" />} />
                <Route path="/music/refund-request" element={<MusicRefundRequest />} />
                <Route path="/refund-request" element={<MusicRefundRequest />} />
                <Route path="/request-refund" element={<MusicRefundRequest />} />
                <Route path="/privacy/discord" element={<DiscordPrivacy />} />
                <Route path="/terms/discord" element={<DiscordTerms />} />
                <Route path="/docs" element={<DocsRedirect />} />
                <Route path="/aidocs" element={<AIDocs />} />
                


              <Route path="*" element={<main className="p-10 text-white">Page not found.</main>}/></Routes>
            </Layout>
          </Router>
      </BrandingProvider>
  );
}
