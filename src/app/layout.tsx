import type { Metadata } from "next";
import { Amiri, Outfit } from "next/font/google";
import "./globals.css";

const amiri = Amiri({
  variable: "--font-amiri",
  subsets: ["arabic"],
  weight: ["400", "700"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Arabic Etymology Checker | Explore Word Origins",
  description: "Discover if a word in any language has an Arabic root or origin. Search and visualize its etymological history through a step-by-step timeline.",
  keywords: ["Arabic root", "Etymology checker", "Word history", "Arabic origin", "Language history", "Etymology timeline"],
  authors: [{ name: "Arabic Etymology Project" }],
  openGraph: {
    title: "Arabic Etymology Checker | Explore Word Origins",
    description: "Discover if a word in any language has an Arabic root or origin. Visualize its timeline.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${amiri.variable} ${outfit.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans selection:bg-indigo-500/30 selection:text-indigo-200">
        {children}
      </body>
    </html>
  );
}
