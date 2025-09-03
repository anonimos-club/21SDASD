import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { AuthProvider } from "@/contexts/auth-context"
import { GameProvider } from "@/contexts/game-context"
import { Suspense } from "react"

export const metadata: Metadata = {
  title: "v0 App",
  description: "Created with v0",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR">
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                // Custom UTM and Click ID tracking for Netlify compatibility
                function getUrlParams() {
                  const params = new URLSearchParams(window.location.search);
                  return {
                    utm_source: params.get('utm_source'),
                    utm_medium: params.get('utm_medium'),
                    utm_campaign: params.get('utm_campaign'),
                    utm_term: params.get('utm_term'),
                    utm_content: params.get('utm_content'),
                    click_id: params.get('click_id'),
                    fbclid: params.get('fbclid'),
                    gclid: params.get('gclid')
                  };
                }
                
                function storeTrackingData() {
                  const params = getUrlParams();
                  const trackingData = {};
                  
                  // Store non-null parameters
                  Object.keys(params).forEach(key => {
                    if (params[key]) {
                      trackingData[key] = params[key];
                      localStorage.setItem('tracking_' + key, params[key]);
                    }
                  });
                  
                  // Store timestamp
                  if (Object.keys(trackingData).length > 0) {
                    localStorage.setItem('tracking_timestamp', Date.now().toString());
                    console.log('[v0] Tracking data stored:', trackingData);
                  }
                }
                
                function sendTrackingEvent(eventName, data = {}) {
                  const trackingData = {
                    event: eventName,
                    timestamp: Date.now(),
                    url: window.location.href,
                    referrer: document.referrer,
                    user_agent: navigator.userAgent,
                    ...data
                  };
                  
                  // Add stored UTM parameters
                  ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'click_id', 'fbclid', 'gclid'].forEach(param => {
                    const value = localStorage.getItem('tracking_' + param);
                    if (value) trackingData[param] = value;
                  });
                  
                  console.log('[v0] Tracking event:', trackingData);
                  
                  // Send to your tracking endpoint (replace with your actual endpoint)
                  fetch('/api/track', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(trackingData)
                  }).catch(e => console.log('[v0] Tracking endpoint not available'));
                }
                
                // Initialize tracking on page load
                document.addEventListener('DOMContentLoaded', function() {
                  storeTrackingData();
                  sendTrackingEvent('page_view');
                });
                
                // Track page views for SPA navigation
                let currentUrl = window.location.href;
                setInterval(() => {
                  if (window.location.href !== currentUrl) {
                    currentUrl = window.location.href;
                    sendTrackingEvent('page_view');
                  }
                }, 1000);
                
                // Make tracking functions globally available
                window.trackEvent = sendTrackingEvent;
              })();
            `,
          }}
        />
      </head>
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <Suspense fallback={<div>Loading...</div>}>
          <AuthProvider>
            <GameProvider>{children}</GameProvider>
          </AuthProvider>
        </Suspense>
        <Analytics />
      </body>
    </html>
  )
}
