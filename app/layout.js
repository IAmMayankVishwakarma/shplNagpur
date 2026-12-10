import "bootstrap/dist/css/bootstrap.min.css";
import "../styles/custom.css";
import { Fraunces, Inter } from "next/font/google";
import BootstrapJS from "../components/BootstrapJS";

const display = Fraunces({ subsets: ["latin"], variable: "--font-display", weight: ["500", "600", "700"] });
const body = Inter({ subsets: ["latin"], variable: "--font-body" });

export const metadata = {
  metadataBase: new URL("https://shplnagpur.com"),
  title: "SHPL Care Network, Nagpur | Hospital, Pharmacy, Consultancy & Wellness",
  description: "Integrated healthcare and wellness network serving Nagpur since 2004.",
  alternates: { canonical: "https://shplnagpur.com/" },
  openGraph: {
    title: "SHPL Care Network, Nagpur",
    description: "Integrated healthcare and wellness network serving Nagpur since 2004.",
    url: "https://shplnagpur.com/",
    type: "website",
    images: ["/SHPL-Black-Logo.webp"]
  },
  twitter: {
    card: "summary",
    title: "SHPL Care Network, Nagpur",
    description: "Integrated healthcare and wellness network serving Nagpur since 2004."
  },
  robots: { index: true, follow: true }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>{children}<BootstrapJS /></body>
    </html>
  );
}
