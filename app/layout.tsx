import type { Metadata } from "next";
import "./globals.css";
import { AppShell } from "@/components/AppShell";

export const metadata: Metadata = {
  title: "SentimentalVision | AI-Powered Facial Emotion Analysis Platform",
  description:
    "Futuristic frontend-only prototype for facial emotion analysis, webcam preview, interactive Recharts analytics, and simulated expression history.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="font-sans antialiased">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
