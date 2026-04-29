import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import { cn } from "@/lib/utils";
import { QueryProvider } from "@/lib/query-provider";
import { AuthEventsListener } from "@/components/auth/AuthEventsListener";

export const metadata: Metadata = {
  title: "Agriveil",
  description: "Plateforme de surveillance climatique et d'arrosage automatique",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={cn(GeistSans.variable, GeistMono.variable)}>
      <body className="antialiased">
        <QueryProvider>
          <AuthEventsListener />
          {children}
        </QueryProvider>
      </body>
    </html>
  );
}