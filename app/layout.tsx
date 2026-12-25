import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Fraunces, IBM_Plex_Mono, Inter } from 'next/font/google';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { AdRails } from '@/components/AdSlot';
import { AuthProvider } from '@/lib/auth';
import { LoaderGate, ServiceWorkerRegister, VisualReveal } from '@/components/CacheAndLoader';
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
    locale: 'en_US',
    title: 'HomeRepairHow — Step-by-Step Home Repair Guides',
    description: siteConfig.description,
    url: '/',
    images: [{ url: '/og.png', width: 1200, height: 630, alt: 'HomeRepairHow — step-by-step home repair guides' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'HomeRepairHow — Step-by-Step Home Repair Guides',
    description: siteConfig.description,
    images: ['/og.png'],
  },
  icons: { icon: '/favicon.svg' },
  verification: { google: '7IpyhSDkVzuRTd--TD9Kouiz707yVT0TTRFmbwzQGTk' },
};

// Set the theme before first paint: saved choice wins, otherwise the
// visitor's system preference. Light is the handbook default.
const themeScript = `(function(){try{var t=localStorage.getItem('hrh-theme');if(t!=='dark'&&t!=='light'){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';}document.documentElement.dataset.theme=t;}catch(e){document.documentElement.dataset.theme='light';}try{if(sessionStorage.getItem('hrh-loader-seen')==='1'){document.documentElement.dataset.loader='seen';}}catch(e){}try{var m=document.cookie.match(/(?:^|;\\s*)googtrans=\\/en\\/([^;]+)/);if(m){var c=decodeURIComponent(m[1]);var rtl=['ur','ar','fa','ps','iw'];document.documentElement.lang=c==='iw'?'he':c;document.documentElement.dir=rtl.indexOf(c)>-1?'rtl':'ltr';}}catch(e){}})();`;

export default function RootLayout({ children }: { children: ReactNode }) {
  const analyticsOn = siteConfig.analytics.enabled && siteConfig.analytics.measurementId;
  const gtmId = siteConfig.analytics.gtmId;
  return (
    <html
      lang="en"
      data-theme="light"
      suppressHydrationWarning
      className={`${fraunces.variable} ${inter.variable} ${plexMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        {/* Google Tag Manager (standard snippet): dataLayer is
            initialised and gtm.start pushed before the container
            script is inserted async. One inline tag in the root
            layout head — a separate async <script src> gets hoisted
            by Next.js ahead of the dataLayer init, and client route
            changes never re-inject this. */}
        {gtmId ? (
          <script
            dangerouslySetInnerHTML={{
              __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtmId}');`,
            }}
          />
        ) : null}
      </head>
      <body>
        {/* Google Tag Manager (noscript) — standard iframe fallback
            immediately after the opening body tag. */}
        {gtmId ? (
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${gtmId}`}
              height="0"
              width="0"
              style={{ display: 'none', visibility: 'hidden' }}
              title="Google Tag Manager"
            />
          </noscript>
        ) : null}
        {/* Branded first-load screen: overlay only, content is in the
            DOM underneath. LoaderGate fades it out the moment the
            page hydrates; CSS auto-hides it as a no-JS fallback. */}
        <div id="hrh-loader" className="hrh-loader dotgrid" aria-hidden="true">
          <div className="hrh-loader-card">
            <span className="hrh-loader-mark">
              <svg viewBox="0 0 48 48" width="30" height="30" fill="none" aria-hidden="true">
                <path
                  className="hrh-loader-draw"
                  d="M30.5 6.5a9.5 9.5 0 0 0-9.2 12.3L8 32.1a4.6 4.6 0 1 0 6.5 6.5l13.3-13.3A9.5 9.5 0 0 0 40 16.1l-6.2 6.2-5.3-1.4-1.4-5.3 6.2-6.2a9.4 9.4 0 0 0-2.8-2.9Z"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <p className="hrh-loader-name">
              HomeRepair<span>How</span>
            </p>
            <p className="spec hrh-loader-label">Opening the handbook</p>
            <span className="hrh-loader-track">
              <span className="hrh-loader-bar" />
            </span>
            <p className="spec hrh-loader-sub">Safety first · Step by step</p>
          </div>
        </div>
        {/* Google Translate element mount point. The script itself is
            loaded lazily by the language picker (English visitors load
            nothing extra); this div stays hidden — the custom picker
            in the header is the only visible language control. */}
        <div id="google_translate_element" className="notranslate" translate="no" aria-hidden="true" />
        <LoaderGate />
        <ServiceWorkerRegister />
        <VisualReveal />
        <AuthProvider>
          <Header />
          <main className="relative">
            <AdRails />
            {children}
          </main>
          <Footer />
        </AuthProvider>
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
