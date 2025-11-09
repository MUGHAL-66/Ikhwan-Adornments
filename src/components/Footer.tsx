import React from 'react';
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-[#003F3E] text-[#E8D8D5]">
      <div className="container mx-auto px-4 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand Section */}
          <div>
            <div className="mb-4">
              <h3 className="text-2xl text-white" style={{ fontFamily: "'Playfair Display', serif" }}>
                Ikhwan
              </h3>
              <p className="text-xs tracking-widest text-[#B76E79]">ADORNMENTS</p>
            </div>
            <p className="text-sm mb-6">
              Exquisite artificial jewellery crafted with passion and precision for the modern woman.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-[#B76E79] transition-colors" aria-label="Facebook">
                <Facebook size={20} />
              </a>
              <a href="#" className="hover:text-[#B76E79] transition-colors" aria-label="Instagram">
                <Instagram size={20} />
              </a>
              <a href="#" className="hover:text-[#B76E79] transition-colors" aria-label="Twitter">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          {/* Shop Links */}
          <div>
            <h4 className="mb-4">Shop</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button onClick={() => onNavigate('shop')} className="hover:text-[#B76E79] transition-colors">
                  All Products
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('necklaces')} className="hover:text-[#B76E79] transition-colors">
                  Necklaces
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('earrings')} className="hover:text-[#B76E79] transition-colors">
                  Earrings
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('rings')} className="hover:text-[#B76E79] transition-colors">
                  Rings
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('bracelets')} className="hover:text-[#B76E79] transition-colors">
                  Bracelets
                </button>
              </li>
            </ul>
          </div>

          {/* About Links */}
          <div>
            <h4 className="mb-4">Information</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button onClick={() => onNavigate('about')} className="hover:text-[#B76E79] transition-colors">
                  About Us
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('contact')} className="hover:text-[#B76E79] transition-colors">
                  Contact
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('blogs')} className="hover:text-[#B76E79] transition-colors">
                  Blog
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('shipping-policy')} className="hover:text-[#B76E79] transition-colors">
                  Shipping Policy
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('return-policy')} className="hover:text-[#B76E79] transition-colors">
                  Return Policy
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('privacy-policy')} className="hover:text-[#B76E79] transition-colors">
                  Privacy Policy
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('terms')} className="hover:text-[#B76E79] transition-colors">
                  Terms & Conditions
                </button>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="mb-4">Stay Connected</h4>
            <p className="text-sm mb-4">Subscribe to receive updates, access to exclusive deals, and more.</p>
            <div className="flex flex-col space-y-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="px-4 py-2 rounded-lg bg-[#005E5B] border border-[#E3C8C5] text-[#E8D8D5] placeholder:text-[#E8D8D5]/50 focus:outline-none focus:border-[#B76E79] text-sm"
              />
              <button className="px-6 py-2 bg-[#B76E79] text-white rounded-lg hover:bg-[#A45E70] transition-colors">
                Subscribe
              </button>
            </div>
            <div className="mt-6 space-y-2 text-sm">
              <div className="flex items-center space-x-2">
                <Mail size={16} />
                <span>info@ikhwanadornments.com</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone size={16} />
                <span>+92 300 1234567</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin size={16} />
                <span>Karachi, Pakistan</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-[#005E5B] text-center text-sm">
          <p>© 2025 Ikhwan Adornments. All rights reserved.</p>
          <button
            onClick={() => onNavigate('admin')}
            className="mt-2 text-xs text-[#E8D8D5]/50 hover:text-[#B76E79] transition-colors"
          >
            Admin Access
          </button>
        </div>
      </div>
    </footer>
  );
};
