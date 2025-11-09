import React, { useState } from 'react';
import { User, Package, Heart, MapPin, LogOut } from 'lucide-react';

interface AuthPagesProps {
  page: 'login' | 'signup' | 'account';
  onNavigate: (page: string) => void;
  onLogin: () => void;
}

export const AuthPages: React.FC<AuthPagesProps> = ({ page, onNavigate, onLogin }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogin = () => {
    setIsLoggedIn(true);
    onLogin();
  };

  if (page === 'account' && isLoggedIn) {
    return (
      <div className="bg-[#FBF9F6] min-h-screen">
        <div className="bg-white border-b border-[#E3C8C5]">
          <div className="container mx-auto px-4 lg:px-8 py-12">
            <h1 className="text-3xl md:text-4xl text-center" style={{ fontFamily: "'Playfair Display', serif" }}>
              My Account
            </h1>
          </div>
        </div>

        <div className="container mx-auto px-4 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Sidebar */}
            <div className="md:col-span-1">
              <div className="bg-white rounded-lg p-6 border border-[#E3C8C5]">
                <div className="text-center mb-6 pb-6 border-b border-[#E3C8C5]">
                  <div className="w-20 h-20 rounded-full bg-[#E8D8D5] mx-auto mb-3 flex items-center justify-center">
                    <User size={32} className="text-[#B76E79]" />
                  </div>
                  <h3>Ayesha Rahman</h3>
                  <p className="text-sm text-[#555555]">ayesha@example.com</p>
                </div>
                <nav className="space-y-2">
                  <button className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg bg-[#E8D8D5] text-[#005E5B]">
                    <User size={20} />
                    <span>Account Details</span>
                  </button>
                  <button className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg hover:bg-[#E8D8D5] transition-colors">
                    <Package size={20} />
                    <span>My Orders</span>
                  </button>
                  <button 
                    onClick={() => onNavigate('wishlist')}
                    className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg hover:bg-[#E8D8D5] transition-colors"
                  >
                    <Heart size={20} />
                    <span>Wishlist</span>
                  </button>
                  <button className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg hover:bg-[#E8D8D5] transition-colors">
                    <MapPin size={20} />
                    <span>Addresses</span>
                  </button>
                  <button 
                    onClick={() => setIsLoggedIn(false)}
                    className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-red-600 hover:bg-red-50 transition-colors"
                  >
                    <LogOut size={20} />
                    <span>Logout</span>
                  </button>
                </nav>
              </div>
            </div>

            {/* Main Content */}
            <div className="md:col-span-2">
              <div className="bg-white rounded-lg p-6 md:p-8 border border-[#E3C8C5]">
                <h2 className="mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
                  Account Information
                </h2>
                <form className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block mb-2">First Name</label>
                      <input
                        type="text"
                        defaultValue="Ayesha"
                        className="w-full px-4 py-2 border border-[#E3C8C5] rounded-lg focus:outline-none focus:border-[#B76E79]"
                      />
                    </div>
                    <div>
                      <label className="block mb-2">Last Name</label>
                      <input
                        type="text"
                        defaultValue="Rahman"
                        className="w-full px-4 py-2 border border-[#E3C8C5] rounded-lg focus:outline-none focus:border-[#B76E79]"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block mb-2">Email</label>
                    <input
                      type="email"
                      defaultValue="ayesha@example.com"
                      className="w-full px-4 py-2 border border-[#E3C8C5] rounded-lg focus:outline-none focus:border-[#B76E79]"
                    />
                  </div>
                  <div>
                    <label className="block mb-2">Phone Number</label>
                    <input
                      type="tel"
                      defaultValue="+92 300 1234567"
                      className="w-full px-4 py-2 border border-[#E3C8C5] rounded-lg focus:outline-none focus:border-[#B76E79]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-8 py-3 bg-[#B76E79] text-white rounded-lg hover:bg-[#A45E70] transition-colors"
                  >
                    Save Changes
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#FBF9F6] min-h-screen">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-md mx-auto">
          <div className="bg-white rounded-lg p-8 border border-[#E3C8C5]">
            <h2 className="text-2xl md:text-3xl mb-6 text-center" style={{ fontFamily: "'Playfair Display', serif" }}>
              {page === 'login' ? 'Welcome Back' : 'Create Account'}
            </h2>
            <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); handleLogin(); }}>
              {page === 'signup' && (
                <div>
                  <label className="block mb-2">Full Name</label>
                  <input
                    type="text"
                    required
                    className="w-full px-4 py-2 border border-[#E3C8C5] rounded-lg focus:outline-none focus:border-[#B76E79]"
                  />
                </div>
              )}
              <div>
                <label className="block mb-2">Email</label>
                <input
                  type="email"
                  required
                  className="w-full px-4 py-2 border border-[#E3C8C5] rounded-lg focus:outline-none focus:border-[#B76E79]"
                />
              </div>
              <div>
                <label className="block mb-2">Password</label>
                <input
                  type="password"
                  required
                  className="w-full px-4 py-2 border border-[#E3C8C5] rounded-lg focus:outline-none focus:border-[#B76E79]"
                />
              </div>
              {page === 'login' && (
                <div className="flex items-center justify-between text-sm">
                  <label className="flex items-center">
                    <input type="checkbox" className="mr-2 accent-[#B76E79]" />
                    Remember me
                  </label>
                  <button type="button" className="text-[#B76E79] hover:underline">
                    Forgot password?
                  </button>
                </div>
              )}
              <button
                type="submit"
                className="w-full px-6 py-3 bg-[#B76E79] text-white rounded-lg hover:bg-[#A45E70] transition-colors"
              >
                {page === 'login' ? 'Sign In' : 'Create Account'}
              </button>
            </form>
            <p className="text-center mt-6 text-sm text-[#555555]">
              {page === 'login' ? "Don't have an account? " : 'Already have an account? '}
              <button
                onClick={() => onNavigate(page === 'login' ? 'signup' : 'login')}
                className="text-[#B76E79] hover:underline"
              >
                {page === 'login' ? 'Sign Up' : 'Sign In'}
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
