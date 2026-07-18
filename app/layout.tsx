import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Iglace — Compléments alimentaires maison & recettes healthy",
  description: "Compléments alimentaires faits maison et recettes healthy partagées. Une approche artisanale et transparente du bien-être au quotidien.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
