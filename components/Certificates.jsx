// components/Certificates.jsx
import { useState } from "react";
import Image from "next/image";
import certificates from "@/data/certificates";
import CertModal from "@/components/CertModal";

export default function Certificates() {
  const [openCert, setOpenCert] = useState(null);

  return (
    <>
      <section id="certs" className="mt-12">
        <h2 className="text-2xl font-bold">Certificates</h2>
        <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
          Click any certificate to open the PDF and verification link.
        </p>

        {/* hybrid: list on mobile, grid on md+ */}
        <div className="mt-6 space-y-4 md:space-y-0 md:grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 md:gap-4">
          {certificates.map((c) => (
            <button
              key={c.id}
              onClick={() => setOpenCert(c)}
              className="w-full rounded-md overflow-hidden shadow-md bg-white dark:bg-gray-800 border dark:border-gray-700 text-left"
            >
              <div className="flex items-start gap-4 p-3 md:block">
                <div className="relative flex-shrink-0 w-24 h-32 md:w-full md:h-auto md:aspect-[3/4] rounded-md overflow-hidden bg-gray-100 dark:bg-gray-700">
                  <Image
                    src={c.thumb}
                    alt={c.title}
                    fill
                    style={{ objectFit: "cover" }}
                    className="object-cover"
                  />
                </div>

                <div className="flex-1 mt-0 md:mt-2">
                  <div className="font-medium text-sm md:text-base">{c.title}</div>
                  {c.subtitle && (
                    <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                      {c.subtitle}
                    </div>
                  )}

                  <div className="mt-3 flex items-center gap-3 md:hidden">
                    <a
                      href={c.verify}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs md:text-sm underline text-indigo-600 dark:text-indigo-400"
                      onClick={(e) => e.stopPropagation()}
                    >
                      Verify
                    </a>
                    <a
                      href={c.pdf}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs md:text-sm underline"
                      onClick={(e) => e.stopPropagation()}
                    >
                      PDF
                    </a>
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* modal is shared - single source of truth */}
      <CertModal cert={openCert} onClose={() => setOpenCert(null)} />
    </>
  );
}
