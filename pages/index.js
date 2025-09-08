// pages/index.jsx
import { useState } from "react";
import { Geist, Geist_Mono } from "next/font/google";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CertModal from "@/components/CertModal";
import Contacts from "@/components/Contacts";

import Certificates from "@/components/Certificates";
import ProjectExperience from "@/components/ProjectExperience";
import Hero from "@/components/Hero";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function Home() {
  const [openCert, setOpenCert] = useState(null);

  return (
    <div className={`${geistSans.className} ${geistMono.className} font-sans bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 min-h-screen`}>
      {/* Navbar */}
      <Navbar />

      <main className="max-w-6xl mx-auto px-6 py-12">
{/* HERO */}
<Hero/>

{/* PROJECTS */}
<ProjectExperience />

{/* CERTIFICATES */}
<Certificates />

{/* CONTACT */}
<Contacts />

{/* Footer */}
</main>
<Footer />

      {/* Certificate modal */}
      {openCert && (
        <CertModal cert={openCert} onClose={() => setOpenCert(null)} />
      )}
    </div>
  );
}
