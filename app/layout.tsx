import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { siteConfig } from '@/lib/site-config';
import './globals.css';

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

export default function RootLayout({ children }: { children: ReactNode }) {
  const adsOn = siteConfig.ads.adsEnabled && siteConfig.ads.adsensePublisherId;
  const analyticsOn = siteConfig.analytics.enabled && siteConfig.analytics.measurementId;
  return (
    <html lang="en">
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
