import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const jakartaLocal = localFont({
  src: [
    {
      path: "./fonts/PlusJakartaSans-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/PlusJakartaSans-Medium.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "./fonts/PlusJakartaSans-SemiBold.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "./fonts/PlusJakartaSans-Bold.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-jakarta-local",
  display: "swap",
});

const cormorantLocal = localFont({
  src: [
    {
      path: "./fonts/CormorantGaramond-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/CormorantGaramond-Italic.woff2",
      weight: "400",
      style: "italic",
    },
    {
      path: "./fonts/CormorantGaramond-Medium.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "./fonts/CormorantGaramond-MediumItalic.woff2",
      weight: "500",
      style: "italic",
    },
    {
      path: "./fonts/CormorantGaramond-SemiBold.woff2",
      weight: "600",
      style: "normal",
    },
  ],
  variable: "--font-cormorant-local",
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
      className={`${jakartaLocal.variable} ${cormorantLocal.variable} ${montserratLocal.variable} h-full antialiased`}
    >
      <body className="min-h-full text-[#133522] font-sans">{children}</body>
    </html>
  );
}
