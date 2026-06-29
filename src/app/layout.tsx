import type { Metadata, Viewport } from "next";
import { Newsreader, Spline_Sans_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const newsreader = Newsreader({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-newsreader",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const splineMono = Spline_Sans_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-spline-mono",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "MedRecord — Private clinical records, kept on your device",
    template: "%s · MedRecord",
  },
  description:
    "MedRecord keeps patient files, consultations, and recordings encrypted on your iPhone. Transcription runs on-device. No servers, no tracking, no account.",
  applicationName: "MedRecord",
  authors: [{ name: "MedRecord" }],
  creator: "MedRecord",
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/icon.svg" }],
  },
  openGraph: {
    type: "website",
    siteName: "MedRecord",
    title: "MedRecord — Private clinical records, kept on your device",
    description:
      "Encrypted, on-device medical records for clinicians. No servers, no tracking, no account.",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "MedRecord" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "MedRecord — Private clinical records, on your device",
    description:
      "Encrypted, on-device medical records for clinicians. No servers, no tracking, no account.",
    images: ["/og-image.png"],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f1f0e9" },
    { media: "(prefers-color-scheme: dark)", color: "#0e1310" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${newsreader.variable} ${splineMono.variable} antialiased`}>
        {/* Resilience: if JS is disabled or fails, force all scroll-reveal
            content (Framer Motion sets inline opacity:0) to be fully visible.
            Guarantees the Privacy / Support / Terms text is always readable. */}
        <noscript>
          {/* eslint-disable-next-line react/no-danger */}
          <style
            dangerouslySetInnerHTML={{
              __html:
                '[style*="opacity:0"]{opacity:1!important;}[style*="blur"]{filter:none!important;}[style*="transform"]{transform:none!important;}',
            }}
          />
        </noscript>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
