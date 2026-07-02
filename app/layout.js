import { Geist } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata = {
  title: "Jérôme Lin — Portfolio",
  description:
    "Portfolio of Jérôme Lin, Computer Science Engineering student at EPITA.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={geistSans.variable}>
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
