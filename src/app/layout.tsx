import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Study Buddy - Your AI-Powered Study Assistant",
  description: "Learn smarter with Study Buddy. Voice-first AI study sessions that adapt to your subject, pace, and learning style.",
  keywords: ["study buddy", "AI tutor", "student assistant", "voice study", "exam prep", "ElevenLabs"],
  openGraph: {
    title: "Study Buddy - Your AI-Powered Study Assistant",
    description: "Voice-first AI study sessions that adapt to you",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
