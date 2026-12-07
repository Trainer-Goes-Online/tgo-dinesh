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
  title: 'Diabetes Mukkt Bharat: Lose 5–15 Kgs, Lower Your HbA1c By Up To 40% & Reduce Medication Dependency In 90 days',
  description:
    'Through a 90-day personalised nutrition programme designed to help Indians take control of diabetes, regain their health & create results that last.',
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
