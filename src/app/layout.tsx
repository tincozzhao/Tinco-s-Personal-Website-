import type { Metadata, Viewport } from "next";
import "@fontsource-variable/open-sans/wght.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "TINCO ZHAO",
  description:
    "Tinco Zhao's personal homepage: stories, projects, photos and ways to connect, in a sunny Frutiger Aero world.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1a8fe8",
};

// Hide the welcome screen before first paint for visitors who already entered
// this session (or arrived on a #section link), so it never flashes.
const enteredScript = `try{if(sessionStorage.getItem("tz-world-entered")==="1"||location.hash.length>1)document.documentElement.classList.add("entered")}catch(e){}`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: enteredScript }} />
        <noscript>
          <style>{`[data-splash]{display:none!important}`}</style>
        </noscript>
      </head>
      <body>{children}</body>
    </html>
  );
}
