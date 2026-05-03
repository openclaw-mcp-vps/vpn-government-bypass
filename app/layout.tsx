import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "StealthVPN — Undetectable VPN for Restricted Regions",
  description: "Bypass government VPN blocks with advanced obfuscation protocols. Domain fronting, protocol mimicry, and stealth tunneling."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="2fac5cd2-a65d-4980-9712-7189c5754ef6"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
