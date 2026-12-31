import type { Metadata } from 'next';
import localFont from 'next/font/local';

import './globals.css';
import './footer.css';

import Analytics from '@/components/shared/Analytics';
import FunnelTracker from '@/components/shared/FunnelTracker';
import MetaPixel from '@/components/shared/MetaPixel';

/* Plus Jakarta Sans, self-hosted variable files so the build never fetches
   Google Fonts. The latin file lacks ₹ (U+20B9), so the latin-ext file sits
   second in the stack and supplies it. Variables go on <html>: the tokens
   that read them are declared on :root. */
const jakarta = localFont({
  src: [
    { path: './fonts/plus-jakarta-sans-latin.woff2', weight: '200 800', style: 'normal' },
    { path: './fonts/plus-jakarta-sans-latin-italic.woff2', weight: '200 800', style: 'italic' },
  ],
  variable: '--font-jakarta',
  display: 'swap',
});

const jakartaExt = localFont({
  src: './fonts/plus-jakarta-sans-latin-ext.woff2',
  weight: '200 800',
  variable: '--font-jakarta-ext',
  display: 'swap',
  preload: false,
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  title: 'Diabetes Mukkt Bharat: Reduce Medication Dependency, Lower Your HbA1c By Up To 40% & Lose 5–15 Kgs In 90 days',
  description:
    'Reduce medication dependency, lower your HbA1c by up to 40% & lose 5–15 kgs in 90 days. Dinesh has guided 5,000+ clients across India, USA, UK, Australia & Sweden.',
  /* Pre-launch: the client facts and legal pages are not signed off. */
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${jakarta.variable} ${jakartaExt.variable}`}>
      <body>
        {children}
        {/* Each renders nothing without its env id. MetaPixel captures
            attribution ABOVE its own pixel guard, on every page. */}
        <MetaPixel />
        <Analytics />
        <FunnelTracker />
      </body>
    </html>
  );
}
