import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Copilot Attribution Remover — Clean Your Git History",
  description: "Automatically detect and remove Co-Authored-by GitHub Copilot lines from your git commits. Bulk processing, automated workflows, and downloadable scripts."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="dd5f67ad-c01c-4e7d-9d52-4cae92926667"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
