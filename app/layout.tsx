import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Goon — An aristocratic salon for the queer vanguard.",
  description:
    "A premium salon and spa sanctuary for gay men in West Hollywood. Join the waitlist for opening updates.",
  openGraph: {
    title: "Goon — An aristocratic salon for the queer vanguard.",
    description:
      "A premium salon and spa sanctuary for gay men in West Hollywood.",
  },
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
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400;1,700&family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400;1,600&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://api.fontshare.com/v2/css?f[]=satoshi@500,700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-charcoal text-ivory font-body antialiased">
        {children}
      </body>
    </html>
  );
}