import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Fraunces, IBM_Plex_Mono, Inter } from 'next/font/google';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { siteConfig } from '@/lib/site-config';
import './globals.css';

const fraunces = Fraunces({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-fraunces',
  display: 'swap',
});
const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});
const plexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-plexmono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: 'HomeRepairHow — Step-by-Step Home Repair Guides',
    template: '%s | HomeRepairHow',
  },
  description: siteConfig.description,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    siteName: siteConfig.name,
    title: 'HomeRepairHow — Step-by-Step Home Repair Guides',
    description: siteConfig.description,
    url: '/',
  },
  icons: { icon: '/favicon.svg' },
  // AdSense / analytics: OFF by default in lib/site-config.ts.
  // While disabled, no ad or analytics script is rendered anywhere.
  ...(siteConfig.ads.adsEnabled && siteConfig.ads.adsensePublisherId
    ? { other: { 'google-adsense-account': siteConfig.ads.adsensePublisherId } }
    : {}),
};

// Set the theme before first paint: saved choice wins, otherwise the
// visitor's system preference. Light is the handbook default.
const themeScript = `(function(){try{var t=localStorage.getItem('hrh-theme');if(t!=='dark'&&t!=='light'){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';}document.documentElement.dataset.theme=t;}catch(e){document.documentElement.dataset.theme='light';}})();`;

export default function RootLayout({ children }: { children: ReactNode }) {
  const adsOn = siteConfig.ads.adsEnabled && siteConfig.ads.adsensePublisherId;
  const analyticsOn = siteConfig.analytics.enabled && siteConfig.analytics.measurementId;
  return (
    <html
      lang="en"
      data-theme="light"
      suppressHydrationWarning
      className={`${fraunces.variable} ${inter.variable} ${plexMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        {adsOn ? (
          <script
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${siteConfig.ads.adsensePublisherId}`}
            crossOrigin="anonymous"
          />
        ) : null}
        {analyticsOn ? (
          <>
            <script
              async
              src={`https://www.googletagmanager.com/gtag/js?id=${siteConfig.analytics.measurementId}`}
            />
            <script
              dangerouslySetInnerHTML={{
                __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${siteConfig.analytics.measurementId}');`,
              }}
            />
          </>
        ) : null}
      </body>
    </html>
  );
}
