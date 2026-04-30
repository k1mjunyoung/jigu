import "./globals.css";
import Link from "next/link";
import { JetBrains_Mono } from "next/font/google";
import { cn } from "@/lib/utils";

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
            <h1 className="text-3xl h-24 font-extrabold leading-24">
              <Link href={"/"}>LaunchX</Link>
            </h1>
          </header>
          <main>{children}</main>
          <footer className="py-24">©2026 JIGU.dev</footer>
        </div>
      </body>
    </html>
  );
}
