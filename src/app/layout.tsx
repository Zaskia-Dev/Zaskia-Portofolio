import type { Metadata } from "next";
import {
  Bricolage_Grotesque,
  DM_Sans,
  Instrument_Serif,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Zaskia Az Zahra | Portofolio Sistem Telekomunikasi, Cyber, IoT & AI",
  description:
    "Portofolio Zaskia Az Zahra (S1 Sistem Telekomunikasi, Universitas Pendidikan Indonesia, IPK 3.72/4.00, PTESOL 550) berisi 28 proyek Cybersecurity, SDN OpenFlow (Accepted JSON SINTA 3), riset ongoing Intelligent Surveillance System (Computer Vision), Google Cloud, Proxmox VE, Fiber Optik OTB, dan Internet of Things.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="id"
      className={`${bricolage.variable} ${dmSans.variable} ${instrumentSerif.variable} ${jetbrains.variable}`}
    >
      <body className="font-sans bg-[#09090B] text-white antialiased selection:bg-[#E11D74] selection:text-white">
        {children}
      </body>
    </html>
  );
}
