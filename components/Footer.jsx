import { Mail, Linkedin, Github, Download } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 dark:border-gray-800 py-6 mt-12">
      <div className="max-w-6xl mx-auto px-4 text-sm space-y-4">
        {/* Copyright */}
        <div className="text-center">
          © {new Date().getFullYear()} Jay Bhagwan — Solaris System Administrator
        </div>

        {/* Social links */}
        <div className="flex flex-wrap justify-center gap-6 text-gray-600 dark:text-gray-400">
          {/* Email */}
          <a
            href="mailto:jaybhagwan0@proton.me"
            className="flex items-center gap-1 hover:text-indigo-600 dark:hover:text-indigo-400"
            aria-label="Email"
          >
            <Mail size={18} />
            <span className="hidden sm:inline">Email</span>
          </a>

          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/in/jaybhagwan0"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 hover:text-indigo-600 dark:hover:text-indigo-400"
            aria-label="LinkedIn"
          >
            <Linkedin size={18} />
            <span className="hidden sm:inline">LinkedIn</span>
          </a>

          {/* GitHub */}
          <a
            href="https://github.com/mnu4513"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 hover:text-indigo-600 dark:hover:text-indigo-400"
            aria-label="GitHub"
          >
            <Github size={18} />
            <span className="hidden sm:inline">GitHub</span>
          </a>

          {/* Resume Download */}
          <a
            href="/Resume_Jay_Bhagwan.pdf"
            download
            className="flex items-center gap-1 hover:text-indigo-600 dark:hover:text-indigo-400"
            aria-label="Download Resume"
          >
            <Download size={18} />
            <span className="hidden sm:inline">Resume</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
