import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { ScrollToTop } from './components/layout/ScrollToTop';
import { AdvisoryPage } from './pages/AdvisoryPage';
import { ContactPage } from './pages/ContactPage';
import { EcosystemPage } from './pages/EcosystemPage';
import { FirmPage } from './pages/FirmPage';
import { HomePage } from './pages/HomePage';
import { InsightsPage } from './pages/InsightsPage';
import { LeadershipPage } from './pages/LeadershipPage';
import { MandatesPage } from './pages/MandatesPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { VenturesPage } from './pages/VenturesPage';

export function App() {
  return (
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <ScrollToTop />
      <div className="flex min-h-screen flex-col bg-canvas text-body">
        <a
          href="#main"
          className="sr-only z-[60] rounded-md bg-brand px-4 py-3 text-sm font-semibold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main" tabIndex={-1} className="flex-1 outline-none">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/firm" element={<FirmPage />} />
            <Route path="/advisory" element={<AdvisoryPage />} />
            <Route path="/ecosystem" element={<EcosystemPage />} />
            <Route path="/ventures" element={<VenturesPage />} />
            <Route path="/mandates" element={<MandatesPage />} />
            <Route path="/leadership" element={<LeadershipPage />} />
            <Route path="/insights" element={<InsightsPage />} />
            <Route path="/insights/:slug" element={<InsightsPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
