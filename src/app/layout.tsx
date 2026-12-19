import { GoogleAnalytics, GoogleTagManager } from "@next/third-parties/google";
import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

import { CookieBanner } from "@/components/cookie-banner";
import { consentDefaultScript } from "@/lib/consent";
import { isIndexable, siteDescription, siteUrl } from "@/lib/seo";
import { site } from "@/lib/site";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
});

// Applies the saved theme, or the system preference, before first paint.
const themeScript = `(function(){try{var t=localStorage.getItem("theme");document.documentElement.classList.toggle("dark",t?t==="dark":matchMedia("(prefers-color-scheme: dark)").matches)}catch(e){}})()`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${site.name} | Fancy Birds & Hatching Eggs in Kenya`,
    template: `%s | ${site.name}`,
  },
  description: siteDescription,
  applicationName: site.name,
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_KE",
    images: [{ url: "/logo.png", alt: site.name }],
  },
  twitter: { card: "summary_large_image" },
  robots: isIndexable ? undefined : { index: false, follow: false },
};

const gtmId = process.env.NEXT_PUBLIC_GTM_ID;
const gaId = process.env.NEXT_PUBLIC_GA_ID;
const hasAnalytics = Boolean(gtmId || gaId);

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jakarta.variable} ${jetbrains.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        {hasAnalytics ? (
          <script dangerouslySetInnerHTML={{ __html: consentDefaultScript }} />
        ) : null}
      </head>
      <body className="min-h-full flex flex-col">{children}
        {hasAnalytics ? <CookieBanner /> : null}
      </body>
      {gtmId ? <GoogleTagManager gtmId={gtmId} /> : null}
      {gaId ? <GoogleAnalytics gaId={gaId} /> : null}
    </html>
  );
}
