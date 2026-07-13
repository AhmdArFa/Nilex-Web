import type { Metadata } from "next";
import "@fontsource/fraunces/400.css";
import "@fontsource/fraunces/500.css";
import "@fontsource/fraunces/600-italic.css";
import "@fontsource/fraunces/700.css";
import "@fontsource/fraunces/900.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
import "@fontsource/ibm-plex-mono/600.css";
import "./globals.css";
import { AuthProvider } from "@/lib/auth";

export const metadata: Metadata = {
  title: "NILEX.AI — Smart Green Ecosystem for Egyptian Agricultural Exports",
  description:
    "AI-powered crop grading, export intelligence, and financial inclusion for 150,000 Egyptian smallholder farmers by 2030.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      style={
        {
          "--font-fraunces": "'Fraunces', ui-serif, Georgia, serif",
          "--font-inter": "'Inter', ui-sans-serif, system-ui, sans-serif",
          "--font-plex-mono": "'IBM Plex Mono', ui-monospace, SFMono-Regular, monospace",
        } as React.CSSProperties
      }
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col">
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
