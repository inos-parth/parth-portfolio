import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "../components/SidebarNav";
import CursorGlow from "../components/CursorGlow";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Parth Soni | Portfolio",
  description: "Backend Engineer Portfolio",
};


export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-dark text-light font-sans">
        <CursorGlow />
        <main className="pt-20">{children}</main>
      </body>
    </html>
  );
}
