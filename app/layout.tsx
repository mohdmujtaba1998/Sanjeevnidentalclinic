import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { Toaster } from "react-hot-toast";
import { Phone, MessageCircle } from "lucide-react";

import Navbar from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CLINIC_INFO, getWhatsAppBookingUrl } from "@/data/clinicData";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-jakarta",
});

export const viewport: Viewport = {
  themeColor: "#126EAD",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: {
    default: `${CLINIC_INFO.name} | ${CLINIC_INFO.doctorName}`,
    template: `%s | ${CLINIC_INFO.shortName}`,
  },
  description:
    "Visit Sanjeevni Dental Clinic & Implant Centre in Vikasnagar, Uttarakhand. Consult Dr. Rohit Tomar (BDS, Implantologist, MPH) for advanced dental implants and patient-focused dental care.",
  keywords: [
    "Sanjeevni Dental Clinic",
    "Dr Rohit Tomar",
    "Dental Clinic in Vikasnagar",
    "Dental Implants in Vikasnagar",
    "Implantologist in Uttarakhand",
    "Best Dentist in Vikasnagar",
    "Root Canal Treatment Vikasnagar",
  ],
  openGraph: {
    title: `${CLINIC_INFO.name} | ${CLINIC_INFO.doctorName}`,
    description:
      "Patient-focused dental care and implantology services in Vikasnagar, Uttarakhand.",
    type: "website",
    locale: "en_IN",
    siteName: CLINIC_INFO.name,
  },
  twitter: {
    card: "summary_large_image",
    title: CLINIC_INFO.name,
    description:
      "Advanced dental care & implantology with Dr. Rohit Tomar in Vikasnagar, Uttarakhand.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const whatsappUrl = getWhatsAppBookingUrl();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Dentist",
    name: CLINIC_INFO.name,
    description:
      "Patient-focused dental care, dental implants, and modern dentistry led by Dr. Rohit Tomar in Vikasnagar, Uttarakhand.",
    telephone: CLINIC_INFO.phoneDisplay,
    email: CLINIC_INFO.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: CLINIC_INFO.address,
      addressLocality: CLINIC_INFO.city,
      addressRegion: CLINIC_INFO.state,
      postalCode: CLINIC_INFO.postalCode,
      addressCountry: CLINIC_INFO.country,
    },
    founder: {
      "@type": "Person",
      name: CLINIC_INFO.doctorName,
      jobTitle: "Dental Surgeon & Implantologist",
    },
    medicalSpecialty: ["Dentistry", "Dental Implantology"],
    sameAs: [CLINIC_INFO.facebookUrl, CLINIC_INFO.instagramUrl].filter(Boolean),
  };

  return (
    <html lang="en" className={`${jakarta.variable} scroll-smooth`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${jakarta.className} flex min-h-screen flex-col bg-white text-[#173B59] antialiased selection:bg-[#DDF2FC] selection:text-[#126EAD]`}
      >
        {/* Accessible Skip Link */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-[#126EAD] focus:px-5 focus:py-2.5 focus:text-sm focus:font-bold focus:text-white focus:shadow-lg"
        >
          Skip to main content
        </a>

        {/* Global Toast Notifications */}
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: "#FFFFFF",
              color: "#173B59",
              border: "1px solid #DDF2FC",
              borderRadius: "16px",
              padding: "14px 18px",
              fontSize: "14px",
              fontWeight: 600,
              boxShadow: "0 12px 30px -8px rgba(23, 59, 89, 0.14)",
            },
            success: {
              iconTheme: {
                primary: "#126EAD",
                secondary: "#FFFFFF",
              },
            },
            error: {
              iconTheme: {
                primary: "#DC2626",
                secondary: "#FFFFFF",
              },
            },
          }}
        />

        <Navbar />

        <div id="main-content" className="flex-1">
          {children}
        </div>

        {/* Floating Quick-Contact Actions */}
        <div
          aria-label="Quick contact actions"
          className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2.5 sm:bottom-6 sm:right-6"
        >
          <a
            href={CLINIC_INFO.phoneHref}
            aria-label={`Call ${CLINIC_INFO.shortName}`}
            title={`Call ${CLINIC_INFO.phoneDisplay}`}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[#DDF2FC] bg-white/95 text-[#126EAD] shadow-lg shadow-[#173B59]/12 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[#42A5DB] hover:bg-[#F5FAFD] sm:hidden"
          >
            <Phone className="h-5 w-5" />
          </a>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Book appointment on WhatsApp"
            className="group inline-flex items-center gap-2.5 rounded-full primary-gradient px-4 py-3 text-xs font-bold text-white shadow-xl shadow-[#126EAD]/25 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-2xl sm:px-5 sm:py-3.5 sm:text-sm"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-white" />
            </span>
            <MessageCircle className="h-4 w-4 sm:h-5 sm:w-5" />
            <span className="hidden sm:inline">WhatsApp Clinic</span>
          </a>
        </div>

        <Footer />
      </body>
    </html>
  );
}