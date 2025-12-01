"use client"

import Link from "next/link"
import { Github, Linkedin, Twitter } from "lucide-react"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-black border-t border-gray-800 py-12">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <p className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent mb-2">
              Sriram R
            </p>
            <p className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent mb-2">
                JAVA Developer
            </p>
            <p className="text-gray-400 text-sm">Creating beautiful digital experiences</p>
          </div>

          {/* Quick Links */}
          <div>
            <p className="font-semibold mb-4">Quick Links</p>
            <div className="space-y-2">
              <Link href="#about" className="block text-gray-400 hover:text-blue-400 transition-colors text-sm">
                About
              </Link>
              <Link href="#projects" className="block text-gray-400 hover:text-blue-400 transition-colors text-sm">
                Projects
              </Link>
              <Link href="#contact" className="block text-gray-400 hover:text-blue-400 transition-colors text-sm">
                Contact
              </Link>
            </div>
          </div>

          {/* Social Links */}
          <div>
            <p className="font-semibold mb-4">Follow</p>
            <div className="flex gap-4">
              <a href="https://github.com/sriramrenu" className="text-gray-400 hover:text-blue-400 transition-colors">
                <Github size={20} />
              </a>
              <a href="https://linkedin.com/in/sriram-r-59024b328" className="text-gray-400 hover:text-blue-400 transition-colors">
                <Linkedin size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 pt-8 text-center text-gray-500 text-sm">
          <p>&copy; {currentYear} All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
