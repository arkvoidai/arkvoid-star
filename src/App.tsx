import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { Layout } from './components/layout/Layout';
import { ToastProvider } from './components/primitives';
import { LenisProvider } from './lib/lenis';
import HomePage from './pages/HomePage';

const WorldPage = lazy(() => import('./pages/SubPages').then((m) => ({ default: m.WorldPage })));
const EnginePage = lazy(() => import('./pages/SubPages').then((m) => ({ default: m.EnginePage })));
const PlatformPage = lazy(() =>
  import('./pages/SubPages').then((m) => ({ default: m.PlatformPage })),
);
const ResearchPage = lazy(() =>
  import('./pages/SubPages').then((m) => ({ default: m.ResearchPage })),
);
const RoadmapPage = lazy(() =>
  import('./pages/SubPages').then((m) => ({ default: m.RoadmapPage })),
);
const InvestPage = lazy(() => import('./pages/SubPages').then((m) => ({ default: m.InvestPage })));
const FaqPage = lazy(() => import('./pages/SubPages').then((m) => ({ default: m.FaqPage })));
const WaitlistPage = lazy(() =>
  import('./pages/SubPages').then((m) => ({ default: m.WaitlistPage })),
);
const LegalPage = lazy(() => import('./pages/SubPages').then((m) => ({ default: m.LegalPage })));
const NotFoundPage = lazy(() =>
  import('./pages/SubPages').then((m) => ({ default: m.NotFoundPage })),
);
const SystemPage = lazy(() => import('./pages/SystemPage'));

const RouteFallback: React.FC = () => (
  <div className="ark-container py-24 min-h-[50dvh] flex items-center">
    <span className="type-mono-label text-[var(--slate-soft)]">Loading view</span>
  </div>
);

export default function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <LenisProvider>
          <ToastProvider>
            <Layout>
              <Suspense fallback={<RouteFallback />}>
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/world" element={<WorldPage />} />
                  <Route path="/engine" element={<EnginePage />} />
                  <Route path="/platform" element={<PlatformPage />} />
                  <Route path="/research" element={<ResearchPage />} />
                  <Route path="/roadmap" element={<RoadmapPage />} />
                  <Route path="/invest" element={<InvestPage />} />
                  <Route path="/faq" element={<FaqPage />} />
                  <Route path="/waitlist" element={<WaitlistPage />} />
                  <Route path="/privacy" element={<LegalPage kind="privacy" />} />
                  <Route path="/terms" element={<LegalPage kind="terms" />} />
                  <Route path="/notices" element={<LegalPage kind="notices" />} />
                  <Route path="/_system" element={<SystemPage />} />
                  <Route path="*" element={<NotFoundPage />} />
                </Routes>
              </Suspense>
            </Layout>
          </ToastProvider>
        </LenisProvider>
      </BrowserRouter>
    </HelmetProvider>
  );
}
