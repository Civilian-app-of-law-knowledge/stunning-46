import { ScrollViewStyleReset } from 'expo-router/html';
import type { PropsWithChildren } from 'react';

/**
 * This file is web-only and used to configure the root HTML for every
 * web page during static rendering.
 * The contents of this function only run in Node.js environments and
 * do not have access to the DOM or browser APIs.
 */
export default function Root({ children }: PropsWithChildren) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        
        {/* Primary Meta Tags */}
        <title>Civilian Law of Knowledge - Legal Rights & Justice Education</title>
        <meta name="title" content="Civilian Law of Knowledge - Legal Rights & Justice Education" />
        <meta 
          name="description" 
          content="Comprehensive civilian-accessible justice platform. Learn your legal rights, locate incarcerated loved ones, access family support resources, and get AI-powered legal information." 
        />
        <meta name="keywords" content="legal rights, inmate search, family support, legal aid, criminal justice, law education, prison resources, expungement, reentry" />
        <meta name="author" content="Civilian Law of Knowledge" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
        
        {/* PWA */}
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#C9A24D" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="CivLawKnow" />
        
        {/* Open Graph / Facebook */}
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Civilian Law of Knowledge - Legal Rights & Justice Education" />
        <meta 
          property="og:description" 
          content="Learn your legal rights, find incarcerated loved ones, access family support resources, and get AI-powered legal information." 
        />
        <meta property="og:image" content="/assets/images/icon.png" />
        <meta property="og:locale" content="en_US" />
        
        {/* Twitter */}
        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:title" content="Civilian Law of Knowledge - Legal Rights & Justice Education" />
        <meta 
          property="twitter:description" 
          content="Learn your legal rights, find incarcerated loved ones, access family support resources, and get AI-powered legal information." 
        />
        <meta property="twitter:image" content="/assets/images/icon.png" />
        
        {/* Security */}
        <meta httpEquiv="Content-Security-Policy" content="default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self' data:; connect-src 'self' https:; frame-src 'self';" />
        <meta httpEquiv="X-Content-Type-Options" content="nosniff" />
        <meta httpEquiv="X-Frame-Options" content="SAMEORIGIN" />
        <meta httpEquiv="X-XSS-Protection" content="1; mode=block" />
        <meta name="referrer" content="strict-origin-when-cross-origin" />
        
        {/* Accessibility */}
        <meta name="accessibility" content="This site is designed to be accessible to all users, including those using assistive technologies." />
        
        {/* Service Worker Registration */}
        <script dangerouslySetInnerHTML={{
          __html: `
            if ('serviceWorker' in navigator) {
              window.addEventListener('load', () => {
                navigator.serviceWorker.register('/service-worker.js')
                  .then(reg => console.log('Service Worker registered'))
                  .catch(err => console.log('Service Worker registration failed'));
              });
            }
          `
        }} />
        
        <ScrollViewStyleReset />
      </head>
      <body>{children}</body>
    </html>
  );
}
