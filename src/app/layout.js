import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
});

export const metadata = {
  metadataBase: new URL("https://aayushpanchal.com"),
  title: {
    default: "Aayush Panchal — Finance, Accounting & Business",
    template: "%s | Aayush Panchal",
  },
  description:
    "Aayush Panchal is a B.Com student at Renaissance University, Indore pursuing Chartered Accountancy. Focused on accounting, Tally bookkeeping, GST compliance, ITR filing, business operations, hospitality, and iron & steel manufacturing.",
  keywords: [
    "Aayush Panchal",
    "aayushpanchal.com",
    "Indore",
    "Ujjain",
    "Madhya Pradesh",
    "Accounting",
    "Tally Bookkeeping",
    "GST Compliance",
    "ITR Filing",
    "Business Registrations",
    "Pursuing CA",
    "Business Operations",
  ],
  authors: [{ name: "Aayush Panchal", url: "https://aayushpanchal.com" }],
  creator: "Aayush Panchal",
  alternates: {
    canonical: "https://aayushpanchal.com",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://aayushpanchal.com",
    siteName: "Aayush Panchal",
    title: "Aayush Panchal — Finance, Accounting & Business",
    description:
      "Pursuing CA · Accounting, Tally bookkeeping, GST compliance, ITR filing, business operations & venture building.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aayush Panchal — Finance, Accounting & Business",
    description:
      "Pursuing CA · Accounting, Tally bookkeeping, GST compliance, ITR filing, business operations & venture building.",
    creator: "@aayushpanchal__",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="font-sans bg-[#08090c] text-[#f8fafc] antialiased">
        {children}
      </body>
    </html>
  );
}