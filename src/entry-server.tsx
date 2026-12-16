import React, { Suspense, lazy } from 'react';
import { renderToPipeableStream } from 'react-dom/server';
import { PassThrough } from 'node:stream';
import { HelmetProvider, type HelmetServerState } from 'react-helmet-async';
import { Route, Routes, StaticRouter } from 'react-router-dom';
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

export interface RenderedRoute {
  html: string;
  headTags: string;
}

export async function renderRoute(url: string): Promise<RenderedRoute> {
  const helmetContext: { helmet?: HelmetServerState } = {};

  const app = (
    <HelmetProvider context={helmetContext}>
      <StaticRouter location={url}>
        <LenisProvider>
          <ToastProvider>
            <Layout>
              <Suspense fallback={null}>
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
                  <Route path="*" element={<NotFoundPage />} />
                </Routes>
              </Suspense>
            </Layout>
          </ToastProvider>
        </LenisProvider>
      </StaticRouter>
    </HelmetProvider>
  );

  const html = await new Promise<string>((resolve, reject) => {
    const stream = new PassThrough();
    const chunks: Buffer[] = [];
    stream.on('data', (chunk) => chunks.push(Buffer.from(chunk)));
    stream.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    stream.on('error', reject);

    const { pipe } = renderToPipeableStream(app, {
      onAllReady() {
        pipe(stream);
      },
      onError(err) {
        reject(err);
      },
    });
  });

  const helmet = helmetContext.helmet;
  const headTags = helmet
    ? [
        helmet.title.toString(),
        helmet.meta.toString(),
        helmet.link.toString(),
        helmet.script.toString(),
      ]
        .filter(Boolean)
        .join('\n    ')
    : '';

  return { html, headTags };
}
