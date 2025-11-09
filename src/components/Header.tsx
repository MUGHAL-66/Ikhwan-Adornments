import React, { useState } from 'react';
import { Search, User, ShoppingCart, Heart, Menu, X } from 'lucide-react';

interface HeaderProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  cartCount: number;
  wishlistCount: number;
}

export const Header: React.FC<HeaderProps> = ({ currentPage, onNavigate, cartCount, wishlistCount }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const menuItems = [
    { label: 'Home', path: 'home' },
    { label: 'Shop All', path: 'shop' },
    { label: 'Necklaces', path: 'necklaces' },
    { label: 'Earrings', path: 'earrings' },
    { label: 'Rings', path: 'rings' },
    { label: 'Bracelets', path: 'bracelets' },
    { label: 'About', path: 'about' },
    { label: 'Contact', path: 'contact' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#FBF9F6] border-b border-[#E3C8C5]">
      <nav className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <button onClick={() => onNavigate('home')} className="flex items-center space-x-2 z-50">
            <div className="flex flex-col items-start">
              <span className="text-2xl tracking-wider text-[#005E5B]" style={{ fontFamily: "'Playfair Display', serif" }}>
                Ikhwan
              </span>
              <span className="text-xs tracking-widest text-[#B76E79] -mt-1">ADORNMENTS</span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {menuItems.map((item) => (
              <button
                key={item.path}
                onClick={() => onNavigate(item.path)}
                className={`relative transition-colors hover:text-[#B76E79] ${
                  currentPage === item.path ? 'text-[#B76E79]' : 'text-[#2C2C2C]'
                }`}
              >
                {item.label}
                <span
                  className={`absolute -bottom-1 left-0 h-0.5 bg-[#B76E79] transition-all ${
                    currentPage === item.path ? 'w-full' : 'w-0 group-hover:w-full'
                  }`}
                />
              </button>
            ))}
          </div>

          {/* Right Icons */}
          <div className="flex items-center space-x-4 lg:space-x-6">
            <button
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="text-[#2C2C2C] hover:text-[#B76E79] transition-colors"
              aria-label="Search"
            >
              <Search size={22} />
            </button>
            <button
              onClick={() => onNavigate('account')}
              className="hidden sm:block text-[#2C2C2C] hover:text-[#B76E79] transition-colors"
              aria-label="Account"
            >
              <User size={22} />
            </button>
            <button
              onClick={() => onNavigate('wishlist')}
              className="relative text-[#2C2C2C] hover:text-[#B76E79] transition-colors"
              aria-label="Wishlist"
            >
              <Heart size={22} />
              {wishlistCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-[#B76E79] text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </button>
            <button
              onClick={() => onNavigate('cart')}
              className="relative text-[#2C2C2C] hover:text-[#B76E79] transition-colors"
              aria-label="Cart"
            >
              <ShoppingCart size={22} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-[#B76E79] text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden text-[#2C2C2C]"
              aria-label="Menu"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Search Bar */}
        {isSearchOpen && (
          <div className="py-4 border-t border-[#E3C8C5]">
            <input
              type="search"
              placeholder="Search for jewellery..."
              className="w-full px-4 py-3 rounded-lg border border-[#E3C8C5] focus:outline-none focus:border-[#B76E79] bg-white"
              autoFocus
            />
          </div>
        )}
      </nav>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden border-t border-[#E3C8C5] bg-[#FBF9F6]">
          <div className="container mx-auto px-4 py-6 space-y-4">
            {menuItems.map((item) => (
              <button
                key={item.path}
                onClick={() => {
                  onNavigate(item.path);
                  setIsMobileMenuOpen(false);
                }}
                className={`block w-full text-left py-2 transition-colors ${
                  currentPage === item.path ? 'text-[#B76E79]' : 'text-[#2C2C2C] hover:text-[#B76E79]'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => {
                onNavigate('account');
                setIsMobileMenuOpen(false);
              }}
              className="block w-full text-left py-2 text-[#2C2C2C] hover:text-[#B76E79] transition-colors sm:hidden"
            >
              My Account
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
