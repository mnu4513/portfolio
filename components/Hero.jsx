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
      Solaris & Linux System Administrator with experience in enterprise
      infrastructure, server management, automation, virtualization, and
      production support. Skilled in Solaris 11.4, Red Hat Enterprise Linux, ZFS, LDOMs, Zones, LVM, Ansible, and monitoring tools.
    </p>

    <div className="mt-6 flex gap-3 flex-wrap">
      <a
        href="#contact"
        className="px-4 py-2 rounded-md bg-indigo-600 text-white hover:bg-indigo-700 transition"
      >
        Contact Me
      </a>

      <a
        href="#certs"
        className="px-4 py-2 rounded-md ring-1 ring-indigo-600 hover:bg-indigo-50 dark:hover:bg-gray-800 transition"
      >
        View Certifications
      </a>
    </div>

    <div className="mt-6 text-sm text-gray-600 dark:text-gray-300 space-y-1">
      <div><strong>Location:</strong> Bengaluru, India</div>
      <div>
        <strong>Expertise:</strong> Solaris 11.4 · RHEL · ZFS · LDOMs · Zones ·
        LVM · Ansible · Bash · Shell Scripting · Monitoring · Incident Management
      </div>
    </div>
  </div>

  {/* Right Side */}
  <div className="flex flex-wrap gap-3 justify-start md:justify-center">
    
    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-gradient-to-r from-indigo-500 to-purple-600 text-white text-sm font-medium shadow-md">
      <Server size={16} />
      Solaris Administration
    </div>

    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-gradient-to-r from-blue-500 to-cyan-600 text-white text-sm font-medium shadow-md">
      <Server size={16} />
      Linux Administration
    </div>

    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-gradient-to-r from-green-500 to-emerald-600 text-white text-sm font-medium shadow-md">
      <Server size={16} />
      ZFS & LVM Storage Management
    </div>

    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-gradient-to-r from-orange-500 to-red-500 text-white text-sm font-medium shadow-md">
      <Server size={16} />
      LDOMs & Zones
    </div>

    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-gradient-to-r from-purple-500 to-pink-600 text-white text-sm font-medium shadow-md">
      <Server size={16} />
      Ansible Automation
    </div>

    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-gradient-to-r from-slate-600 to-slate-800 text-white text-sm font-medium shadow-md">
      <Server size={16} />
      Production Support
    </div>

  </div>
</section>
  )
}

export default Hero