import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "maverick-sports.apk — download",
  description: "Download maverick-sports.apk. Direct, free, no sign-up.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600&family=Hanken+Grotesk:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <div className="bg-decor" aria-hidden="true" />
        <div className="grain-layer" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
