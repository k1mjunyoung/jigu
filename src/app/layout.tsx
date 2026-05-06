import "./globals.css";
import Link from "next/link";
import { JetBrains_Mono } from "next/font/google";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cn("dark", "font-mono", jetbrainsMono.variable)}>
      <body>
        <div className="max-w-[768px] px-4 min-h-screen mx-auto bg-background">
          <header>
            <h1 className="my-6 text-3xl font-black">
              <Link href={"/"}>t0</Link>
              <Badge variant="secondary" className="ml-2">
                BETA
              </Badge>
            </h1>
          </header>
          <main>{children}</main>
          <footer className="py-24">©2026 JIGU.DEV</footer>
        </div>
      </body>
    </html>
  );
}
