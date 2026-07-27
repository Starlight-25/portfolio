import { Geist } from "next/font/google";
import "./globals.css";
import Monogram from "./components/Monogram";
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

// Runs before first paint to set the theme with no flash of the wrong colors:
// an explicit choice in localStorage wins, otherwise follow the OS preference.
const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark"){t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";}document.documentElement.setAttribute("data-theme",t);}catch(e){}})();`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={geistSans.variable} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <Monogram />
        <Navbar />
        {children}
      </body>
    </html>
  );
}
