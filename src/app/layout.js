import "./globals.css";
import { Poppins, Quicksand } from "next/font/google";
import Providers from "@/provider/Providers";

// Self-hosted via next/font — no render-blocking @import, no layout shift.
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-poppins",
  display: "swap",
});

const quicksand = Quicksand({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-quicksand",
  display: "swap",
});

export const metadata = {
  title: "CourtNest — Premium Court Rentals",
  description: "CourtNest Sports Club Management System",
  icons: {
    icon: "/favicon.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      data-theme="courtnest"
      className={`h-full antialiased bg-[#faf8f5] ${poppins.variable} ${quicksand.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col font-quicksand bg-[#faf8f5] text-[#1f2937]" suppressHydrationWarning>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
