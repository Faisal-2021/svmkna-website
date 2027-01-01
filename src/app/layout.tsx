import type { Metadata } from "next";
import { Cormorant_Garamond, Noto_Serif_Devanagari, Plus_Jakarta_Sans } from "next/font/google";
import { SCHOOL } from "@/data/school";
import "./globals.css";

const schoolJsonLd = {
  "@context": "https://schema.org",
  "@type": "School",
  name: SCHOOL.name,
  url: SCHOOL.websiteUrl,
  logo: "https://svmkna.in/images/brand/svm-logo.png",
  image: "https://svmkna.in/images/opt/hero-campus.jpg",
  telephone: SCHOOL.phone,
  email: SCHOOL.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "D-1, Kamla Nagar",
    addressLocality: "Agra",
    addressRegion: "Uttar Pradesh",
    postalCode: "282004",
    addressCountry: "IN",
  },
};

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const devanagari = Noto_Serif_Devanagari({
  subsets: ["devanagari"],
  weight: ["500", "600", "700"],
  variable: "--font-devanagari-face",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://svmkna.in"),
  title: "Saraswati Vidya Mandir Senior Secondary School | Kamla Nagar, Agra",
  description:
    "Saraswati Vidya Mandir Senior Secondary School, D-1, Kamla Nagar, Agra - 282004. CBSE Affiliated (No. 2130136, School Code 60057). Fostering academic excellence, Indian values, creativity, and innovation.",
  keywords: [
    "Saraswati Vidya Mandir",
    "SVM Kamla Nagar Agra",
    "CBSE School Agra",
    "Senior Secondary School",
    "Vidya Bharati",
  ],
  icons: {
    icon: "/images/brand/svm-logo.png",
    apple: "/images/brand/svm-logo.png",
  },
  openGraph: {
    type: "website",
    title: "Saraswati Vidya Mandir Senior Secondary School — Kamla Nagar, Agra",
    description:
      "CBSE-affiliated senior secondary school in Kamla Nagar, Agra. 8,541 sq. mtr. campus, 62 dedicated teachers, 8 laboratories, and holistic NEP-aligned education.",
    images: ["/images/opt/hero-campus.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jakarta.variable} ${devanagari.variable}`}
    >
      <body className="bg-background font-sans text-foreground antialiased selection:bg-saffron/25 selection:text-maroon">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schoolJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
