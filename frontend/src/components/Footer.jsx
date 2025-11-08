import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Linkedin, Instagram, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-b from-gray-900 to-black text-white mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-[#FF6F00]">IndiaMart</h3>
            <p className="text-gray-400 mb-4">
              India's leading B2B marketplace connecting buyers with verified suppliers across the country.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-10 h-10 bg-[#2E3192] hover:bg-[#00A699] rounded-full flex items-center justify-center transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-[#2E3192] hover:bg-[#00A699] rounded-full flex items-center justify-center transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-[#2E3192] hover:bg-[#00A699] rounded-full flex items-center justify-center transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-[#2E3192] hover:bg-[#00A699] rounded-full flex items-center justify-center transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="text-gray-400 hover:text-[#00A699] transition-colors">Home</Link></li>
              <li><Link to="/products" className="text-gray-400 hover:text-[#00A699] transition-colors">Products</Link></li>
              <li><Link to="/about" className="text-gray-400 hover:text-[#00A699] transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-[#00A699] transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* For Buyers */}
          <div>
            <h3 className="text-lg font-semibold mb-4">For Buyers</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-[#00A699] transition-colors">Post Requirements</a></li>
              <li><a href="#" className="text-gray-400 hover:text-[#00A699] transition-colors">Browse Suppliers</a></li>
              <li><a href="#" className="text-gray-400 hover:text-[#00A699] transition-colors">Request for Quote</a></li>
              <li><a href="#" className="text-gray-400 hover:text-[#00A699] transition-colors">Buyer FAQ</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-gray-400">
                <MapPin className="w-5 h-5 flex-shrink-0 mt-0.5 text-[#FF6F00]" />
                <span>Infopark, Kochi, Kerala, India</span>
              </li>
              <li className="flex items-center gap-2 text-gray-400">
                <Phone className="w-5 h-5 text-[#FF6F00]" />
                <span>+91 1234567890</span>
              </li>
              <li className="flex items-center gap-2 text-gray-400">
                <Mail className="w-5 h-5 text-[#FF6F00]" />
                <span>support@indiamart.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} IndiaMart. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;