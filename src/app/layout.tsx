import type { Metadata } from "next";
import { Onest } from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { site } from "@/content/site";
import "./globals.css";

const onest = Onest({ variable: "--font-onest", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "CloudStach | Custom software and products for modern businesses",
    template: "%s | CloudStach",
  },
  description: site.description,
  openGraph: { type: "website", siteName: site.name, locale: "en_PH" },
  twitter: { card: "summary_large_image" },
};

// Runs before first paint. Light is the default; only a saved choice changes it.
const themeScript = `try{if(localStorage.getItem("theme")==="dark")document.documentElement.dataset.theme="dark"}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="light"
      data-scroll-behavior="smooth"
      className={`${onest.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex min-h-full flex-col font-sans">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-20 focus:bg-canvas focus:px-4 focus:py-2"
        >
          Skip to content
        </a>
        <SiteHeader />
        {/* Clouds drift past the edges of their section; the clip stops them at the page's. */}
        <div className="flex flex-1 flex-col overflow-clip">
          <main id="main" tabIndex={-1} className="flex flex-1 flex-col outline-none">
            {children}
          </main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
