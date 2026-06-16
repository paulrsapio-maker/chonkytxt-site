import type { Metadata, Viewport } from "next";
import { Press_Start_2P, VT323 } from "next/font/google";
import "./globals.css";

// Pixel display font — headlines, eyebrows, the wordmark. Used sparingly.
const pixel = Press_Start_2P({
  variable: "--font-press",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

// Retro terminal font — the body workhorse. Leans into the "TXT" identity.
const term = VT323({
  variable: "--font-vt",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://chonkytxt.ai"),
  title: "Chonky.TXT — smart notes with a cat inside",
  description:
    "Sublime-fast plain-text notes with Chonkers, an AI cat (powered by Claude) that reads across your notes, pulls out tasks, and remembers who you are. Free, local-first, and open source.",
  applicationName: "Chonky.TXT",
  authors: [{ name: "Paul" }],
  creator: "Paul",
  keywords: [
    "notes app",
    "macOS notes",
    "AI notes",
    "Claude",
    "markdown editor",
    "local-first",
    "open source",
    "Chonky.TXT",
    "Chonkers",
  ],
  openGraph: {
    title: "Chonky.TXT — smart notes with a cat inside",
    description:
      "Free, local-first notes with an AI cat named Chonkers living in the margins. Powered by Claude.",
    url: "https://chonkytxt.ai",
    type: "website",
    siteName: "Chonky.TXT",
  },
  twitter: {
    card: "summary_large_image",
    title: "Chonky.TXT — smart notes with a cat inside",
    description: "Free, local-first notes with an AI cat named Chonkers living in the margins.",
  },
};

export const viewport: Viewport = {
  themeColor: "#1a1714",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${pixel.variable} ${term.variable} h-full`}>
      <body className="min-h-full antialiased">{children}</body>
    </html>
  );
}
