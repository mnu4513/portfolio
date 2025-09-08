import React from 'react';
import { Linkedin, Mail, Phone, Server } from "lucide-react";

const Hero = () => {
  return (
    <section id="home" className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
              Jay Bhagwan
            </h1>
            <p className="mt-4 text-lg text-gray-700 dark:text-gray-300">
              Solaris System Administrator (Associate) — ZFS, LDOMs, automation, enterprise support.
            </p>

            <div className="mt-6 flex gap-3 flex-wrap">
              <a href="#contact" className="px-4 py-2 rounded-md bg-indigo-600 text-white">
                Contact
              </a>
              <a href="#certs" className="px-4 py-2 rounded-md ring-1 ring-indigo-600">
                View Certificates
              </a>
            </div>

            <div className="mt-6 text-sm text-gray-600 dark:text-gray-300 space-y-1">
              <div><strong>Location:</strong> Bengaluru, India</div>
              <div><strong>Skills:</strong> Solaris 11.4 · ZFS · LDOMs · Ansible · Bash</div>
            </div>
          </div>
<div className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-gradient-to-r from-indigo-500 to-purple-600 text-white text-sm font-medium shadow-md">
  <Server size={16} />
  Solaris System Administrator
</div>
</section>
  )
}

export default Hero