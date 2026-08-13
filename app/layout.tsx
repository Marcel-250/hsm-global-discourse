import type { Metadata } from "next";
import { SessionProvider } from "next-auth/react";
import "./globals.css";

export const metadata: Metadata = {
  title: "HSM Global Discourse",
  description: "Training platform for Model UN, Debate, and Public Speaking",
  keywords: ["MUN", "Debate", "Public Speaking", "Training", "Education"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className="h-full antialiased scroll-smooth"
    >
      <body className="min-h-screen flex flex-col bg-white">
        <SessionProvider>
          {children}
        </SessionProvider>
      </body>
    </html>
  );
}
