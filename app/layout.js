import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import {
  Pixelify_Sans,
  DM_Sans,
  DotGothic16,
} from "next/font/google";
import { GeistPixelSquare } from "geist/font/pixel/square";

const pixelify = Pixelify_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-pixel",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

const dotGothic = DotGothic16({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-dotgothic",
  display: "swap",
});


export const metadata = {
  metadataBase: new URL("https://yubhi.vercel.app"),

  title: "Yūbhi — A Little World Between Day and Night",
  description:
    "A little world between day and night. A quiet digital space to pause, breathe and wander.",

  applicationName: "Yūbhi",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title: "Yūbhi — A Little World Between Day and Night",
    description:
      "A quiet digital space to pause, breathe and wander.",
    url: "/",
    siteName: "Yūbhi",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/images/og-image.png",
        width: 1734,
        height: 907,
        alt: "Yūbhi — A peaceful corner of the internet.",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Yūbhi — A Little World Between Day and Night",
    description:
      "A quiet digital space to pause, breathe and wander.",
    images: ["/images/og-image.png"],
  },

  robots: {
    index: true,
    follow: true,
  },
};



export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${pixelify.variable} ${dmSans.variable} ${GeistPixelSquare.variable} ${dotGothic.variable}`}
    >
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}

