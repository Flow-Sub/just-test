
import React from "react";
import { Link } from "react-router-dom";
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin, MessageCircle } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-[#101916] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Company Info */}
          <div>
            <Link to="/" aria-label="EmpowerX home"><img src="/empower-logo.jpeg" alt="EmpowerX" className="h-20 w-20 rounded-full mb-5" /></Link>
            <p className="text-gray-300 mb-4">
              Unleashing Your Potential in eCommerce & Beyond
            </p>
            <div className="flex space-x-4">
              <a href="#" aria-label="Facebook" className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-slate-400 hover:text-emerald-300">
                <Facebook size={20} />
              </a>
              <a href="#" aria-label="Twitter" className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-slate-400 hover:text-emerald-300">
                <Twitter size={20} />
              </a>
              <a href="#" aria-label="Instagram" className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-slate-400 hover:text-emerald-300">
                <Instagram size={20} />
              </a>
              <a href="#" aria-label="LinkedIn" className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-slate-400 hover:text-emerald-300">
                <Linkedin size={20} />
              </a>
            </div>
          </div>
          
          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold tracking-wide mb-5">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <Link to="/marketing" className="text-slate-400 break-words hover:text-emerald-300 transition-colors">
                  Marketing Programs
                </Link>
              </li>
              <li>
                <Link to="/ecommerce" className="text-slate-400 break-words hover:text-emerald-300 transition-colors">
                  E-Commerce Programs
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-slate-400 break-words hover:text-emerald-300 transition-colors">
                  Professional Services
                </Link>
              </li>
              <li>
                <Link to="/certifications" className="text-slate-400 break-words hover:text-emerald-300 transition-colors">
                  Certifications
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-slate-400 break-words hover:text-emerald-300 transition-colors">
                  About Us
                </Link>
              </li>
            </ul>
          </div>
          
          {/* Contact Info */}
          <div>
            <h3 className="text-sm font-semibold tracking-wide mb-5">Contact Information</h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <MapPin size={16} className="mr-3 mt-1 shrink-0 text-emerald-400" />
                <span className="text-slate-400">DHA Phase 5, Lahore, Pakistan</span>
              </li>
              <li className="flex items-start">
                <Mail size={16} className="mr-3 mt-1 shrink-0 text-emerald-400" />
                <a href="mailto:empowergroup9595@gmail.com" className="text-slate-400 break-words hover:text-emerald-300 transition-colors">
                empowergroup9595@gmail.com
                </a>
              </li>
              <li className="flex items-start">
                <Phone size={16} className="mr-3 mt-1 shrink-0 text-emerald-400" />
                <a href="tel:+923018069427" className="text-slate-400 break-words hover:text-emerald-300 transition-colors">
                  +92 301 8069427
                </a>
              </li>
              <li className="flex items-start">
                <MessageCircle size={16} className="mr-3 mt-1 shrink-0 text-emerald-400" />
                <a href="https://wa.me/923018069427" className="text-slate-400 break-words hover:text-emerald-300 transition-colors">
                  WhatsApp Support
                </a>
              </li>
            </ul>
          </div>
          
          {/* Newsletter */}
          <div>
            <h3 className="text-sm font-semibold tracking-wide mb-5">Subscribe to Newsletter</h3>
            <p className="text-slate-400 mb-4">
              Stay updated with our latest programs and offers
            </p>
            <form className="space-y-3">
              <input
                type="email" aria-label="Newsletter email address"
                placeholder="Your email address"
                className="w-full px-4 py-2 bg-white/5 border border-white/15 rounded-xl focus:outline-none focus:ring-2 focus:ring-empower-green"
                required
              />
              <button
                type="submit"
                className="w-full px-4 py-2 bg-emerald-600 text-white font-medium rounded-xl hover:opacity-90 transition-opacity"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
        
        <div className="border-t border-white/10 mt-12 pt-7 flex flex-col sm:flex-row justify-between gap-4 text-sm">
          <p className="text-slate-400">
            &copy; {new Date().getFullYear()} EmpowerX. All rights reserved.
          </p><span className="text-slate-500">Learn. Build. Grow.</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
