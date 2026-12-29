import type { Metadata } from "next";
import { Anek_Latin, Rozha_One } from "next/font/google";
import Shell from "@/components/shell/Shell";
import { lessonLinks } from "@/lib/lessons";
import { weeks } from "@/lib/weeks";
import "./globals.css";

const anek = Anek_Latin({ variable: "--font-anek", subsets: ["latin", "latin-ext"] });
const rozha = Rozha_One({ variable: "--font-rozha", weight: "400", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Business Data Management",
  description:
    "Lessons, worked ledgers, flashcards and 333 exam-style questions for Business Data Management (BSMS2001).",
  authors: [{ name: "Jashvanth J" }],
};

// Runs before first paint, so nothing flashes: page colour (saved, otherwise the system setting), reading size, rail.
const setupScript = `(function(){var d=document.documentElement,g=function(k){try{return localStorage.getItem(k)}catch(e){return null}};var t=g('theme');if(t!=='light'&&t!=='dark'&&t!=='reading'){t=window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}d.dataset.theme=t;var s=+g('bdm-size');if([80,90,100,110,125,140].indexOf(s)<0)s=100;d.dataset.size=s;d.style.setProperty('--read',s/100);d.dataset.nav=g('bdm-nav')==='mini'?'mini':'full'})()`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning className={`${anek.variable} ${rozha.variable} antialiased`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: setupScript }} />
      </head>
      <body>
        <Shell items={lessonLinks} weeks={weeks.map(({ id, title, blurb, first }) => ({ id, title, blurb, first }))}>{children}</Shell>
      </body>
    </html>
  );
}
