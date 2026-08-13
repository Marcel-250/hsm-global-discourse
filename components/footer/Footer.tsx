'use client';

import Link from 'next/link';
import { Mail, MapPin, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="font-bold text-xl mb-4">HSM Global Discourse</h3>
            <p className="text-gray-400">
              Training the next generation of global leaders in Model UN, Debate, and Public Speaking.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-400">
              <li><Link href="/about" className="hover:text-white transition">About Us</Link></li>
              <li><Link href="/academy" className="hover:text-white transition">Academy</Link></li>
              <li><Link href="/mun" className="hover:text-white transition">MUN</Link></li>
              <li><Link href="/publications" className="hover:text-white transition">Publications</Link></li>
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h4 className="font-bold mb-4">Programs</h4>
            <ul className="space-y-2 text-gray-400">
              <li><Link href="/academy" className="hover:text-white transition">Model UN</Link></li>
              <li><Link href="/academy" className="hover:text-white transition">Debate</Link></li>
              <li><Link href="/academy" className="hover:text-white transition">Public Speaking</Link></li>
              <li><Link href="/publications" className="hover:text-white transition">Research Hub</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold mb-4">Contact</h4>
            <ul className="space-y-3 text-gray-400">
              <li className="flex items-center gap-2">
                <Mail size={18} />
                <a href="mailto:info@hsmglobaldiscourse.com" className="hover:text-white transition">
                  info@hsmglobaldiscourse.com
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={18} />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin size={18} className="mt-1" />
                <span>Global</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center text-gray-400">
            <p>&copy; 2024 HSM Global Discourse. All rights reserved.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <Link href="#" className="hover:text-white transition">Privacy Policy</Link>
              <Link href="#" className="hover:text-white transition">Terms of Service</Link>
              <Link href="#" className="hover:text-white transition">Contact</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
