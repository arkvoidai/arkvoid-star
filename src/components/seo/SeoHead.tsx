import React from 'react';
import { Helmet } from 'react-helmet-async';
import {
  buildRouteSchemas,
  getCanonicalUrl,
  OG_IMAGE_URL,
  ROUTE_META,
} from './routeMeta';
import { ARKVOID_BRAND } from '../../styles/tokens';

export interface SeoHeadProps {
  path: string;
  title?: string;
  description?: string;
  noindex?: boolean;
}

export const SeoHead: React.FC<SeoHeadProps> = ({
  path,
  title,
  description,
  noindex = false,
}) => {
  const spec = ROUTE_META[path];
  const resolvedTitle = title ?? spec?.title ?? 'Arkvoid';
  const resolvedDescription = description ?? spec?.description ?? '';
  const canonicalUrl = getCanonicalUrl(path);
  const schemas = buildRouteSchemas(path);

  return (
    <Helmet>
      <html lang="en" />
      <title>{resolvedTitle}</title>
      <meta name="description" content={resolvedDescription} />
      <meta name="theme-color" content="#F4F5F8" />
      {noindex ? <meta name="robots" content="noindex, nofollow" /> : null}
      <link rel="canonical" href={canonicalUrl} />

      {/* Open Graph */}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Arkvoid" />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:title" content={resolvedTitle} />
      <meta property="og:description" content={resolvedDescription} />
      <meta property="og:image" content={OG_IMAGE_URL} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta
        property="og:image:alt"
        content="Arkvoid — Persistent AI Cultivation World, Engine and Platform"
      />

      {/* Twitter / X */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:site" content={ARKVOID_BRAND.xHandle} />
      <meta name="twitter:title" content={resolvedTitle} />
      <meta name="twitter:description" content={resolvedDescription} />
      <meta name="twitter:image" content={OG_IMAGE_URL} />

      {/* Structured Data (JSON-LD) */}
      {schemas.map((schema, idx) => (
        <script key={idx} type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      ))}
    </Helmet>
  );
};
