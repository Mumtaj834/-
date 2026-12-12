import "./globals.css";
import { Fraunces, Nunito_Sans } from "next/font/google";

const display = Fraunces({ subsets: ["latin"], variable: "--font-display" });
const body = Nunito_Sans({ subsets: ["latin"], variable: "--font-body" });

export const metadata = {
  title: "Chiya Chautary | Order Food Online",
  description: "Hot chai, momo and snacks delivered to your door. Order on WhatsApp.",
};
export const viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${display.variable} ${body.variable} font-body`}>{children}</body>
    </html>
  );
}
