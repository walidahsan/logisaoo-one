import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Red_Hat_Display } from "next/font/google";
import { site } from "./site";
import { Backdrop } from "./components/backdrop";
import { Consent } from "./components/consent";
import { CursorTrail } from "./components/cursor";
import { Footer } from "./components/footer";
import { Header } from "./components/header";
import { Helper } from "./components/helper";
import { Scrollbar } from "./components/scrollbar";
import "./globals.css";

const geist = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const display = Red_Hat_Display({ variable: "--font-red-hat", subsets: ["latin"], style: "italic", weight: ["700", "900"] });

export const metadata: Metadata = {
  title: `${site.name} | House, furniture and office moves across the UK`,
  description: site.description,
};

export const viewport: Viewport = { themeColor: "#020202", colorScheme: "dark" };

// Skips the loading screen on reloads, back and forward, and when coming from another page of this site.
// It reads the page history only and stores nothing on the device.
const introScript = `try{if(performance.getEntriesByType("navigation")[0].type!=="navigate"||document.referrer.startsWith(location.origin+"/"))document.documentElement.dataset.introSeen=""}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-GB"
      className={`${geist.variable} ${geistMono.variable} ${display.variable} antialiased`}
      suppressHydrationWarning
    >
      <body>
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
        <Backdrop />
        <Header />
        {children}
        <Footer />
        <Helper />
        <Consent />
        <Scrollbar />
        <CursorTrail />
      </body>
    </html>
  );
}
