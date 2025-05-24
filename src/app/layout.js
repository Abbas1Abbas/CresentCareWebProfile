import { Poppins } from "next/font/google";
import "./globals.css";
import Header from "@/Components/Header/Header";
import DownloadIcon from "@/Components/DowloadIcon/DownloadIcon";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"]
});

export const metadata = {
  title: "Cresent Care",
  description: "Cresent Care",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className = {`${poppins.variable}`}>
        <Header />
        {children}
        <DownloadIcon />
      </body>
    </html>
  );
}
