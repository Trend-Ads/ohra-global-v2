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
      className={`${interLocal.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#F6F6F2] text-[#1D241E] font-sans">
        {children}
      </body>
    </html>
  );
}
