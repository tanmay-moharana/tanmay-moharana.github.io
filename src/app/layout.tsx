import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import ThemeProvider from "@/components/ThemeProvider";
import { AuthProvider } from "@/context/AuthContext";
import { SettingsProvider } from "@/context/SettingsContext";

const inter = Inter({ subsets: ["latin"] });

const SITE_URL = "https://tanmaymoharana.com";
const TITLE = "Tanmay Moharana — Product Leader, IoT & Connected Hardware";
const DESCRIPTION =
  "Product manager with 10+ years building IoT and connected hardware products, from industrial sensors to fleet asset trackers. Currently at Webfleet (Bridgestone).";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: "/",
    siteName: "Tanmay Moharana",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Tanmay Moharana" }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/og-image.jpg"],
  },
};

// Structured data so search engines understand who the site is about
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Tanmay Moharana",
  url: SITE_URL,
  image: `${SITE_URL}/og-image.jpg`,
  jobTitle: "Product Manager – Hardware Platform (Asset Tracking)",
  worksFor: { "@type": "Organization", name: "Webfleet Solutions (Bridgestone)" },
  sameAs: [
    "https://www.linkedin.com/in/tanmay-moharana/",
    "https://github.com/tanmay-moharana",
    "https://medium.com/@tanmaymoharana",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <link rel="preload" as="image" href="/hero-poster.webp" fetchPriority="high" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <Script id="theme-script" strategy="beforeInteractive">{`
          (function() {
            try {
              var t = localStorage.getItem('portfolio-theme');
              if (t === 'light') {
                document.documentElement.classList.remove('dark');
              }
            } catch(e) {}
          })();
        `}</Script>
      </head>
      <body className={`${inter.className} antialiased`}>
        <AuthProvider>
          <SettingsProvider>
            <ThemeProvider>
              {children}
            </ThemeProvider>
          </SettingsProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
