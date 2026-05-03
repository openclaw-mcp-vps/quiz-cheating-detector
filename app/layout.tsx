import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Quiz Cheating Detector – Detect Online Quiz Cheating Patterns",
  description: "Analyze quiz submission patterns to identify potential cheating behaviors. Built for online course creators and educators."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="25043bf8-d411-470b-907a-0b4f6053a184"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  );
}
