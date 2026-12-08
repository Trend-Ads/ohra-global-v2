import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const interLocal = localFont({
  src: [
    {
      path: "./fonts/Inter-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/Inter-Bold.ttf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-inter-local",
  display: "swap",
});

const timesLocal = localFont({
  src: [
    {
      path: "./fonts/TimesNewRoman-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/TimesNewRoman-Italic.ttf",
      weight: "400",
      style: "italic",
    },
  ],
  variable: "--font-times-local",
  display: "swap",
});

const montserratLocal = localFont({
  src: [
    {
      path: "./fonts/Montserrat-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/Montserrat-Medium.woff2",
      weight: "500",
      style: "normal",
    },
  ],
  variable: "--font-montserrat-local",
  display: "swap",
});

export const metadata: Metadata = {
  title: "OHRA Global Ventures | Curating Places, Creating Stories",
  description:
    "OHRA is an integrated property and hospitality management company bringing together real estate expertise, personalised hospitality, technology and operational excellence.",
  other: {
    google: "notranslate",
    "content-language": "en",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      translate="no"
      className={`${interLocal.variable} ${timesLocal.variable} ${montserratLocal.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#F6F6F2] text-[#133522] font-sans">
        {children}
      </body>
    </html>
  );
}
