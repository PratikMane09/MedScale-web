import { Plus_Jakarta_Sans, Lora } from "next/font/google";
import ConditionalNavbar from "@/components/layout/ConditionalNavbar";
import { ConsultationProvider } from "@/components/patient/ConsultationProvider";
import { CurrencyProvider } from "@/components/patient/CurrencyProvider";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const lora = Lora({
  subsets: ["latin"],
  variable: "--font-lora",
  display: "swap",
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

export const metadata = {
  title: "MedScale — Accredited Hospitals, Top Doctors & Transparent Treatment Costs",
  description:
    "Connect directly with JCI & NABH accredited hospitals and senior specialists in India. Compare treatment packages, get a free medical opinion in 24 hours, and receive full visa & travel coordination.",
  keywords:
    "medical tourism india, affordable healthcare, cardiac surgery india, cancer treatment, knee replacement, IVF india, best hospitals india, JCI accredited hospitals",
  openGraph: {
    title: "MedScale — Accredited Hospitals & Transparent Treatment Costs",
    description:
      "Compare verified hospitals, specialist doctors, and upfront treatment packages across India.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${plusJakartaSans.variable} ${lora.variable} h-full`}
    >
      <body
        className={`${plusJakartaSans.className} min-h-full flex flex-col bg-page-bg text-gray-900 antialiased`}
      >
        <CurrencyProvider>
          <ConsultationProvider>
            <ConditionalNavbar />
            <main className="flex-1 flex flex-col w-full">{children}</main>
          </ConsultationProvider>
        </CurrencyProvider>
      </body>
    </html>
  );
}
