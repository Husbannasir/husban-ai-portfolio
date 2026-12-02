import type { Metadata, Viewport } from "next";
import "./globals.css";

const profileImage =
  "https://lh3.googleusercontent.com/a/ACg8ocI5y-hVVYRhlAFxiyVuG4X8H_QMUb3_vfHG-Z9bY3QKglKBAzXxuQ=s600-c-no";

export const metadata: Metadata = {
  title: {
    default: "Husban Nasir | AI Engineer & Software Engineering Graduate",
    template: "%s | Husban Nasir",
  },
  description:
    "Explore the portfolio of Husban Nasir, an AI Engineer and Software Engineering graduate in Karachi, Pakistan. View AI applications, machine learning, IoT and software development projects.",
  applicationName: "Husban Nasir Portfolio",
  authors: [{ name: "Husban Nasir" }],
  creator: "Husban Nasir",
  publisher: "Husban Nasir",
  keywords: [
    "Husban Nasir", "AI Engineer Pakistan", "AI Engineer Karachi",
    "Software Engineering Graduate", "Python Developer", "FastAPI Developer",
    "Machine Learning", "Generative AI", "Gemini API", "React Developer",
    "SmartBin", "KaamWala AI", "NLP", "IoT Projects",
  ],
  openGraph: {
    type: "profile",
    locale: "en_PK",
    title: "Husban Nasir | AI Engineer",
    description: "Building useful intelligence into real products. Explore AI, machine learning, IoT and software projects by Husban Nasir.",
    siteName: "Husban Nasir Portfolio",
    images: [{ url: profileImage, width: 600, height: 600, alt: "Husban Nasir — AI Engineer" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Husban Nasir | AI Engineer",
    description: "AI Engineer portfolio featuring practical AI applications, machine learning and software projects.",
    images: [profileImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  category: "technology",
  formatDetection: { email: false, address: false, telephone: false },
  referrer: "strict-origin-when-cross-origin",
};

export const viewport: Viewport = {
  themeColor: "#070b12",
  colorScheme: "dark",
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Husban Nasir",
  jobTitle: "AI Engineer",
  description: "Software Engineering graduate focused on AI application development, machine learning and practical software solutions.",
  email: "mailto:husbannasir@gmail.com",
  image: profileImage,
  address: { "@type": "PostalAddress", addressLocality: "Karachi", addressCountry: "PK" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "University of Karachi — UBIT" },
  knowsAbout: [
    "AI application development", "Python", "FastAPI", "Machine Learning",
    "Natural Language Processing", "Large Language Models", "RAG fundamentals",
    "React.js", "SQL", "Data Analytics", "IoT application development",
  ],
  sameAs: [
    "https://github.com/Husbannasir",
    "https://www.linkedin.com/in/husban-nasir-770954246/",
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </body>
    </html>
  );
}
