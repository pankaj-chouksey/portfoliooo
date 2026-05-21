import type { Metadata } from "next";
import { Anybody, Caveat, Antonio } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Navbar } from "@/components/layout/navbar";
import { CustomCursor } from "@/components/common/custom-cursor";

const anybody = Anybody({
  subsets: ["latin"],
  variable: "--font-anybody",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
  display: "swap",
});

const antonio = Antonio({
  subsets: ["latin"],
  variable: "--font-antonio",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Portfolio | Your Name",
    template: "%s | Your Name",
  },
  description: "A modern portfolio showcasing my work and expertise",
  keywords: [
    "portfolio",
    "web developer",
    "designer",
    "creative",
    "projects",
  ],
  authors: [{ name: "Your Name" }],
  creator: "Your Name",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://yourportfolio.com",
    title: "Portfolio | Your Name",
    description: "A modern portfolio showcasing my work and expertise",
    siteName: "Your Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Portfolio | Your Name",
    description: "A modern portfolio showcasing my work and expertise",
    creator: "@yourusername",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${anybody.variable} ${caveat.variable} ${antonio.variable}`}>
      <body className="antialiased bg-[#222222] cursor-none">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          <CustomCursor />
          <Navbar />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
