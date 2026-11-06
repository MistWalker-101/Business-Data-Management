import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import ThemeToggle from "@/components/ThemeToggle";
import NavLinks from "@/components/NavLinks";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "BDM Studio",
  description: "Think like an economist: Business Data Management for engineers.",
};

const themeScript = `try{var t=localStorage.getItem('theme');if(t!=='light')document.documentElement.classList.add('dark')}catch(e){document.documentElement.classList.add('dark')}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-screen flex flex-col">
        <header className="border-b border-border bg-panel/80 backdrop-blur sticky top-0 z-10">
          <nav className="mx-auto max-w-4xl px-4 min-h-14 py-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm [&_a]:whitespace-nowrap">
            <Link href="/" className="font-mono font-semibold text-accent">
              BDM<span className="text-muted">.studio</span>
            </Link>
            <NavLinks />
            <span className="ml-auto hidden sm:block" />
            <ThemeToggle />
          </nav>
        </header>
        <main className="mx-auto w-full max-w-4xl px-4 py-8 flex-1">{children}</main>
      </body>
    </html>
  );
}
