// © Kalash Gite. All rights reserved.
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import Backdrop from "@/components/Backdrop";
import Footer from "@/components/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: "TaskFlow — Plan. Track. Finish. | by Kalash Gite",
  description:
    "TaskFlow is a full-stack task manager with secure authentication, deadlines and live progress tracking. © Kalash Gite. All rights reserved.",
  authors: [{ name: "Kalash Gite" }],
  creator: "Kalash Gite",
  other: { copyright: "© Kalash Gite. All rights reserved." },
};

export const viewport: Viewport = { themeColor: "#07041a" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased">
        <Backdrop />
        <div className="flex min-h-screen flex-col">
          <div className="flex-1">{children}</div>
          <Footer />
        </div>
      </body>
    </html>
  );
}
