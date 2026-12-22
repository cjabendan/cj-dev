import type { Metadata } from "next";
import { Geist, Geist_Mono, Source_Serif_4 } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "next-themes";
import { ConvexClientProvider } from "@/components/providers/ConvexClientProvider";
import BotWidget from "@/components/ui/BotWidget";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const sourceSerif4 = Source_Serif_4({
  variable: "--font-source-serif-4",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: {
    default: "Christian Abendan | Software Engineer",
    template: "%s | Christian Abendan",
  },
  description:
    "Portfolio of Christian Abendan, a software engineer and a web/mobile developer specializing in React, Next.js, React Native (EXPO), and reactive modern applications.",
  keywords: [
    "Christian Abendan",
    "Software Engineer",
    "Full-Stack Developer",
    "Web Developer",
    "Mobile Developer",
    "React Developer",
    "Next.js Developer",
    "React Native (EXPO) Developer",
  ],
  authors: [{ name: "Christian Abendan" }],
  creator: "Christian Abendan",
  metadataBase: new URL("https://cjabendan.is-a.dev"),
  openGraph: {
    title: "Christian Abendan | Software Engineer",
    description: "Explore the modern web architectures, full-stack systems, and applications built by Christian Abendan.",
    url: "https://cjabendan.is-a.dev",
    siteName: "Christian Abendan | Software Engineer",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Christian Abendan",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Christian Abendan | Software Engineer",
    description: "Building and solving solutions with modern technologies.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${sourceSerif4.variable} h-full antialiased`}
    >
      <body className="min-h-screen flex flex-col relative bg-[var(--background)] text-[var(--foreground)] selection:bg-[var(--foreground)] selection:text-[var(--background)]">
      
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
          <div className="hero-dot-grid absolute -top-8 -right-8 h-[380px] w-[380px] sm:h-[520px] sm:w-[520px] [mask-image:radial-gradient(circle_at_top_right,black_20%,transparent_70%)]" />
          <div className="hero-dot-grid absolute -bottom-8 -left-8 h-[380px] w-[380px] sm:h-[520px] sm:w-[520px] [mask-image:radial-gradient(circle_at_bottom_left,black_20%,transparent_70%)]" />
        </div>

        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <ConvexClientProvider>
            <div className="relative z-10 flex flex-1 flex-col">{children}</div>
            <BotWidget />
          </ConvexClientProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
