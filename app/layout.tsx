
import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { Toaster } from "react-hot-toast";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: {
    default:
      "Sanjeevni Dental Clinic & Implant Centre | Dr. Rohit Tomar",
    template: "%s | Sanjeevni Dental Clinic",
  },
  description:
    "Visit Sanjeevni Dental Clinic & Implant Centre in Vikasnagar, Uttarakhand. Consult Dr. Rohit Tomar for dental implants and other dental treatments.",
  keywords: [
    "Sanjeevni Dental Clinic",
    "Dr Rohit Tomar",
    "Dental Clinic in Vikasnagar",
    "Dental Implants in Vikasnagar",
    "Implantologist in Uttarakhand",
    "Dental Treatment",
  ],
  openGraph: {
    title: "Sanjeevni Dental Clinic & Implant Centre",
    description:
      "Patient-focused dental care and implantology services in Vikasnagar, Uttarakhand.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${jakarta.className} flex min-h-screen flex-col antialiased`}
      >
        <Toaster position="top-right" />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
