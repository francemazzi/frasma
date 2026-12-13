import "../styles/globals.css";
import type { AppProps } from "next/app";
import Head from "next/head";
import localFont from "next/font/local";
import { Geist_Mono } from "next/font/google";
import { useEffect } from "react";
import WebMcpProvider from "../components/agent/WebMcpProvider";
import { captureAttribution } from "../lib/attribution";
import { LanguageProvider } from "../lib/i18n/context";

const satoshi = localFont({
  src: [
    { path: "../fonts/Satoshi-Regular.woff2", weight: "400", style: "normal" },
    { path: "../fonts/Satoshi-Medium.woff2", weight: "500", style: "normal" },
    { path: "../fonts/Satoshi-Bold.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-satoshi",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

export default function App({ Component, pageProps }: AppProps) {
  useEffect(() => {
    captureAttribution();
  }, []);

  return (
    <LanguageProvider>
      <Head>
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, viewport-fit=cover"
        />
      </Head>
      <div className={`${satoshi.variable} ${geistMono.variable} font-sans`}>
        <WebMcpProvider />
        <Component {...pageProps} />
      </div>
    </LanguageProvider>
  );
}
