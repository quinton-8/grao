import type { Metadata } from "next";
import type { ReactNode } from "react";
import { NavBar } from "@/components/NavBar";
import "./globals.css";

export const metadata: Metadata = {
  title: "Grao — Ground-Level Practitioner Network",
  description:
    "Find the closest real practitioners by where they work and what they do for authentic user feedback and peer problem solving.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <NavBar />
        <main className="container main-content">{children}</main>
      </body>
    </html>
  );
}
