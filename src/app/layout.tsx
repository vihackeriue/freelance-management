import type { Metadata } from "next";
import { Inter } from "next/font/google"; // Using Inter as refined option
import "./globals.css";
import { Navigation } from "@/components/layout/Navigation";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Freelance Job Manager",
  description: "Manage your freelance jobs and revenue",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={inter.className}>
        <div className="relative flex min-h-screen flex-col">
          <Navigation />
          <main className="flex-1 container mx-auto py-6">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
