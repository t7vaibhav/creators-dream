import React from 'react';
import { Instagram, Youtube, Linkedin, Twitter, ArrowUp, MessageCircle } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0a0a0a] border-t border-[#FFE500]/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <img 
              src="https://customer-assets.emergentagent.com/job_influencer-hub-140/artifacts/ll4iu0xj_creatordream_nlvcgd.png" 
              alt="Creators Dream Logo" 
              className="h-12 mb-6"
            />
            <p className="text-[#B8B8B8] mb-6 leading-relaxed">
              Empowering creators to turn their passion into progress through authentic brand collaborations.
            </p>
            {/* Social Links */}
            <div className="flex items-center gap-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#B8B8B8] hover:text-[#E4405F] transition-colors duration-300"
                aria-label="Instagram"
              >
                <Instagram size={24} />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#B8B8B8] hover:text-[#FF0000] transition-colors duration-300"
                aria-label="YouTube"
              >
                <Youtube size={24} />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#B8B8B8] hover:text-[#0077B5] transition-colors duration-300"
                aria-label="LinkedIn"
              >
                <Linkedin size={24} />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#B8B8B8] hover:text-[#1DA1F2] transition-colors duration-300"
                aria-label="Twitter"
              >
                <Twitter size={24} />
              </a>
            </div>
          </div>

          {/* Platform Links */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Platform</h3>
            <ul className="space-y-3">
              <li>
                <a href="#creators" className="text-[#B8B8B8] hover:text-[#FFE500] transition-colors duration-200">
                  For Creators
                </a>
              </li>
              <li>
                <a href="#brands" className="text-[#B8B8B8] hover:text-[#FFE500] transition-colors duration-200">
                  For Brands
                </a>
              </li>
              <li>
                <a href="#how-it-works" className="text-[#B8B8B8] hover:text-[#FFE500] transition-colors duration-200">
                  How It Works
                </a>
              </li>
              <li>
                <a href="#case-studies" className="text-[#B8B8B8] hover:text-[#FFE500] transition-colors duration-200">
                  Case Studies
                </a>
              </li>
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Company</h3>
            <ul className="space-y-3">
              <li>
                <a href="#about" className="text-[#B8B8B8] hover:text-[#FFE500] transition-colors duration-200">
                  About Us
                </a>
              </li>
              <li>
                <a href="#blog" className="text-[#B8B8B8] hover:text-[#FFE500] transition-colors duration-200">
                  Blog
                </a>
              </li>
              <li>
                <a href="#careers" className="text-[#B8B8B8] hover:text-[#FFE500] transition-colors duration-200">
                  Careers
                </a>
              </li>
              <li>
                <a href="#contact" className="text-[#B8B8B8] hover:text-[#FFE500] transition-colors duration-200">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Legal</h3>
            <ul className="space-y-3">
              <li>
                <a href="#privacy" className="text-[#B8B8B8] hover:text-[#FFE500] transition-colors duration-200">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#terms" className="text-[#B8B8B8] hover:text-[#FFE500] transition-colors duration-200">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#cookies" className="text-[#B8B8B8] hover:text-[#FFE500] transition-colors duration-200">
                  Cookie Policy
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-[#FFE500]/10 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-[#B8B8B8] text-sm">
              © {new Date().getFullYear()} Creators Dream. All rights reserved.
            </p>
            <p className="text-[#B8B8B8] text-sm">
              Made with ❤️ for creators in India
            </p>
          </div>
        </div>
      </div>

      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/1234567890"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:bg-[#20BA5A] transition-all duration-300 hover:scale-110 z-50 group"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle size={28} />
        <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-[#1a1a1a] text-white px-4 py-2 rounded-lg text-sm font-semibold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
          Chat with us!
        </span>
      </a>

      {/* Scroll to Top Button */}
      <button
        onClick={scrollToTop}
        className="fixed bottom-8 left-8 bg-[#FFE500] text-[#0a0a0a] p-4 rounded-full shadow-2xl hover:bg-[#FFD700] transition-all duration-300 hover:scale-110 z-50"
        aria-label="Scroll to top"
      >
        <ArrowUp size={24} />
      </button>
    </footer>
  );
};

export default Footer;
