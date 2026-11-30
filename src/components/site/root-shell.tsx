import "@/app/globals.css";

// Each locale is its own root layout so <html lang> matches the original (en-US / vi).
export function RootShell({ lang, children }: { lang: string; children: React.ReactNode }) {
  return (
    <html lang={lang} className="js">
      {/* eslint-disable-next-line @next/next/no-head-element -- App Router root layout */}
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font -- fonts are shared by every route of this root layout */}
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Google+Sans+Flex:wght@1..1000&family=Zalando+Sans+Expanded:wght@200..900&display=swap" />
        {/* eslint-disable-next-line @next/next/no-css-tags -- kept out of the bundler, see scripts/clone/extract.mjs */}
        <link rel="stylesheet" href="/css/original.css" />
      </head>
      <body className="home page lightbox">
        <script src="/demo-form.js" async />{children}</body>
    </html>
  );
}
