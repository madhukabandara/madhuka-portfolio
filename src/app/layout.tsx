import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});


export const metadata: Metadata = {
  metadataBase: new URL("https://madhuka-portfolio-deployment.vercel.app"),
  title: "Madhuka Bandara | Software Engineering Undergraduate",
  verification: {
  google: "oP0IcfpP5jt-9WMOkM7Sn9tXrcJiBMIwSeWC0i3XjLU",
},
  description:
    "Explore the portfolio of Madhuka Bandara, a Software Engineering Undergraduate interested in software development, web technologies, and innovative solutions.",
  keywords: [
    "Madhuka Bandara",
    "Software Engineering",
    "Software Developer",
    "Web Development",
    "Portfolio",
    "Sri Lanka",
  ],
  authors: [{ name: "Madhuka Bandara" }],
  openGraph: {
    title: "Madhuka Bandara | Portfolio",
    description:
      "Software Engineering Undergraduate passionate about technology, software development, and innovation.",
    type: "website",
  },
};


export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
