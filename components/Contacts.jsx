import React from 'react';
import { Linkedin, Mail, Phone } from "lucide-react";

const Contacts = () => {
  return (
        <section id="contact" className="mt-12">
      <h2 className="text-2xl font-bold">Contact</h2>

      {/* Email */}
      <p className="mt-2 text-sm flex items-center gap-2">
        <Mail size={16} className="text-indigo-600 dark:text-indigo-400" />
        <a className="underline" href="mailto:jaybhagwan0@proton.me">
          jaybhagwan0@proton.me
        </a>
      </p>

      {/* Phone */}
      <p className="mt-2 text-sm flex items-center gap-2">
        <Phone size={16} className="text-indigo-600 dark:text-indigo-400" />
        <a href="tel:+918949354125">+91 89493 54125</a>
      </p>

       {/* LinkedIn */}
      <p className="mt-2 text-sm flex items-center gap-2">
        <Linkedin size={16} className="text-indigo-600 dark:text-indigo-400" />
        <a
            href="https://www.linkedin.com/in/jaybhagwan0"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 hover:text-indigo-600 dark:hover:text-indigo-400"
            aria-label="LinkedIn"
          >
            <span className=" sm:inline">LinkedIn</span>
          </a>
      </p>
 
    </section>
  )
}

export default Contacts;