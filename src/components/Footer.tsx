import { Scale, Phone, Mail, MapPin, Facebook, Twitter, Linkedin, Instagram } from "lucide-react";
import { Link } from "react-router-dom";

export const Footer = () => {
  return (
    <footer className="bg-gradient-dark-section text-white relative overflow-hidden">
      {/* Ambient Background Effects */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[hsl(43,74%,49%)]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[hsl(43,74%,49%)]/5 rounded-full blur-3xl" />

      <div className="container px-4 mx-auto relative z-10">
        {/* Main Footer Content */}
        <div className="py-16 grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-6 group">
              <Scale className="h-10 w-10 text-[hsl(43,74%,49%)] transition-all duration-300 group-hover:scale-110 group-hover:rotate-12" />
              <span className="flex flex-col">
                <span className="text-2xl font-display font-bold leading-none">
                  Fowler Baker Shade
                </span>
                <span className="text-xs font-accent text-white/60 uppercase tracking-widest mt-1">
                  Attorneys at Law
                </span>
              </span>
            </Link>
            <p className="text-white/70 mb-6 leading-relaxed">
              Trusted legal advocates serving Johnson City and surrounding areas for over 50 years.
              Your rights, our priority.
            </p>

            {/* Social Media */}
            <div className="flex gap-3">
              <a
                href="#"
                className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-[hsl(43,74%,49%)] hover:text-[hsl(213,82%,9%)] transition-all duration-300 hover-lift-sm"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-[hsl(43,74%,49%)] hover:text-[hsl(213,82%,9%)] transition-all duration-300 hover-lift-sm"
                aria-label="Twitter"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-[hsl(43,74%,49%)] hover:text-[hsl(213,82%,9%)] transition-all duration-300 hover-lift-sm"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-[hsl(43,74%,49%)] hover:text-[hsl(213,82%,9%)] transition-all duration-300 hover-lift-sm"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display font-bold text-xl mb-6 text-[hsl(43,74%,49%)]">Quick Links</h3>
            <ul className="space-y-3 text-white/70">
              <li>
                <Link to="/about" className="hover:text-[hsl(43,74%,49%)] transition-colors duration-300 font-accent">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/our-process" className="hover:text-[hsl(43,74%,49%)] transition-colors duration-300 font-accent">
                  Our Process
                </Link>
              </li>
              <li>
                <Link to="/cost-and-fees" className="hover:text-[hsl(43,74%,49%)] transition-colors duration-300 font-accent">
                  Cost & Fees
                </Link>
              </li>
              <li>
                <Link to="/about#attorneys" className="hover:text-[hsl(43,74%,49%)] transition-colors duration-300 font-accent">
                  Our Team
                </Link>
              </li>
              <li>
                <Link to="/locations" className="hover:text-[hsl(43,74%,49%)] transition-colors duration-300 font-accent">
                  Locations
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[hsl(43,74%,49%)] transition-colors duration-300 font-accent">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-display font-bold text-xl mb-6 text-[hsl(43,74%,49%)]">Resources</h3>
            <ul className="space-y-3 text-white/70">
              <li>
                <Link to="/blog" className="hover:text-[hsl(43,74%,49%)] transition-colors duration-300 font-accent">
                  Blog
                </Link>
              </li>
              <li>
                <Link to="/success-stories" className="hover:text-[hsl(43,74%,49%)] transition-colors duration-300 font-accent">
                  Success Stories
                </Link>
              </li>
              <li>
                <Link to="/faq" className="hover:text-[hsl(43,74%,49%)] transition-colors duration-300 font-accent">
                  FAQ
                </Link>
              </li>
              <li>
                <Link to="/bankruptcy-calculator" className="hover:text-[hsl(43,74%,49%)] transition-colors duration-300 font-accent">
                  Bankruptcy Calculator
                </Link>
              </li>
              <li>
                <Link to="/disability-assessment" className="hover:text-[hsl(43,74%,49%)] transition-colors duration-300 font-accent">
                  SSDI Assessment
                </Link>
              </li>
              <li>
                <Link to="/injury-estimator" className="hover:text-[hsl(43,74%,49%)] transition-colors duration-300 font-accent">
                  Injury Estimator
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-display font-bold text-xl mb-6 text-[hsl(43,74%,49%)]">Contact Us</h3>
            <ul className="space-y-4 text-white/70">
              <li className="flex items-start gap-3">
                <Phone className="h-5 w-5 text-[hsl(43,74%,49%)] mt-0.5 flex-shrink-0" />
                <div>
                  <a href="tel:+14239286106" className="hover:text-[hsl(43,74%,49%)] transition-colors font-accent">
                    (423) 928-6106
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="h-5 w-5 text-[hsl(43,74%,49%)] mt-0.5 flex-shrink-0" />
                <div>
                  <a href="mailto:info@fowlerbakershade.com" className="hover:text-[hsl(43,74%,49%)] transition-colors font-accent break-all">
                    info@fowlerbakershade.com
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-[hsl(43,74%,49%)] mt-0.5 flex-shrink-0" />
                <div className="font-accent">
                  <p>123 Main Street</p>
                  <p>Johnson City, TN 37604</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 py-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-white/50 text-sm text-center sm:text-left font-accent">
              © {new Date().getFullYear()} Fowler Baker Shade PLLC. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm text-white/50 font-accent">
              <Link to="/privacy-policy" className="hover:text-[hsl(43,74%,49%)] transition-colors">
                Privacy Policy
              </Link>
              <span className="text-white/30">•</span>
              <Link to="/terms-of-service" className="hover:text-[hsl(43,74%,49%)] transition-colors">
                Terms of Service
              </Link>
              <span className="text-white/30">•</span>
              <Link to="/sitemap" className="hover:text-[hsl(43,74%,49%)] transition-colors">
                Sitemap
              </Link>
            </div>
          </div>
          <p className="mt-4 text-center text-white/40 text-xs font-accent">
            The information on this website is for general information purposes only and is not legal advice.
          </p>
        </div>
      </div>
    </footer>
  );
};
