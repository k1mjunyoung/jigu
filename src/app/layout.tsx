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
        <div className="max-w-[600px] min-h-screen mx-auto bg-background px-[15px] shadow-[rgba(100,100,111,0.2)_0px_7px_29px_0px]">
          <header className="text-2xl h-16 font-bold leading-16">
            <Link href={"/"}>LaunchX</Link>
          </header>
          <main className="pt-3">{children}</main>
          <footer className="py-24 text-gray-500">©2026 JIGU.dev</footer>
        </div>
      </body>
    </html>
  );
}
