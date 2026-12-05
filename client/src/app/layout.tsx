import { AuthNav } from "@/components/auth-nav";
import { Logo } from "@/components/logo";
import { SessionProvider } from "@/components/session-provider";
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "./globals.css";
import Link from "next/link";
import { JetBrains_Mono } from "next/font/google";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { GoogleAnalytics } from "@next/third-parties/google";

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: siteConfig.keywords,
  authors: [{ name: siteConfig.creator }],
  creator: siteConfig.creator,
  openGraph: {
    title: siteConfig.title,
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.name,
    locale: "ko_KR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className={cn("dark", jetbrainsMono.variable)}>
      <body>
        <SessionProvider>
          <div className="max-w-[768px] px-4 min-h-screen mx-auto bg-background">
            <header className="flex items-center justify-between">
              <h1 className="my-6 flex items-center gap-3">
                <Link href={"/"}>
                  <Logo className="h-9 w-auto" />
                </Link>
                <Badge variant="secondary">BETA</Badge>
              </h1>
              <AuthNav />
            </header>
            <main>{children}</main>
            <footer className="py-24 flex flex-wrap gap-4 text-sm text-muted-foreground">
              <span>©2026 JIGU.DEV</span>
              <Link href="/about">소개</Link>
              <Link href="/privacy-policy">개인정보처리방침</Link>
            </footer>
          </div>
        </SessionProvider>
      </body>
      <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS_ID!} />
    </html>
  );
}
