import React from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { blogPosts } from '../data/blogs';

interface StaticPagesProps {
  page: string;
  data?: any;
  onNavigate: (page: string, data?: any) => void;
}

export const StaticPages: React.FC<StaticPagesProps> = ({ page, data, onNavigate }) => {
  if (page === 'about') {
    return (
      <div className="bg-[#FBF9F6]">
        <div className="relative h-[400px] overflow-hidden">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1633459653247-c09d20fb22e6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqZXdlbHJ5JTIwY3JhZnRzbWFuc2hpcHxlbnwxfHx8fDE3NjI2MTIzOTN8MA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="About Us"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#005E5B]/80 to-[#E8D8D5]/40 flex items-center justify-center">
            <h1 className="text-4xl md:text-5xl text-white" style={{ fontFamily: "'Playfair Display', serif" }}>
              Our Story
            </h1>
          </div>
        </div>
        <div className="container mx-auto px-4 lg:px-8 py-16">
          <div className="max-w-3xl mx-auto space-y-8">
            <div>
              <h2 className="text-2xl md:text-3xl mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
                Welcome to Ikhwan Adornments
              </h2>
              <p className="text-[#555555] leading-relaxed">
                Founded with a passion for beauty and elegance, Ikhwan Adornments brings you the finest collection 
                of artificial jewellery that celebrates the modern woman. Each piece in our collection is thoughtfully 
                designed to blend timeless craftsmanship with contemporary aesthetics.
              </p>
            </div>
            <div>
              <h3 className="text-xl mb-3">Our Mission</h3>
              <p className="text-[#555555] leading-relaxed">
                To make luxury accessible to every woman by offering exquisite, high-quality artificial jewellery 
                that doesn't compromise on style or elegance. We believe that every woman deserves to feel beautiful 
                and confident, regardless of the occasion.
              </p>
            </div>
            <div>
              <h3 className="text-xl mb-3">Our Values</h3>
              <ul className="space-y-2 text-[#555555]">
                <li>• Quality Craftsmanship</li>
                <li>• Timeless Design</li>
                <li>• Customer Satisfaction</li>
                <li>• Ethical Practices</li>
                <li>• Continuous Innovation</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (page === 'contact') {
    return (
      <div className="bg-[#FBF9F6] min-h-screen">
        <div className="bg-white border-b border-[#E3C8C5]">
          <div className="container mx-auto px-4 lg:px-8 py-12">
            <h1 className="text-3xl md:text-4xl text-center" style={{ fontFamily: "'Playfair Display', serif" }}>
              Contact Us
            </h1>
          </div>
        </div>
        <div className="container mx-auto px-4 lg:px-8 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-2xl mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
                Get In Touch
              </h2>
              <p className="text-[#555555] mb-8">
                Have a question? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
              </p>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <Mail className="text-[#B76E79] flex-shrink-0 mt-1" size={24} />
                  <div>
                    <h4 className="mb-1">Email</h4>
                    <p className="text-[#555555]">info@ikhwanadornments.com</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <Phone className="text-[#B76E79] flex-shrink-0 mt-1" size={24} />
                  <div>
                    <h4 className="mb-1">Phone</h4>
                    <p className="text-[#555555]">+92 300 1234567</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <MapPin className="text-[#B76E79] flex-shrink-0 mt-1" size={24} />
                  <div>
                    <h4 className="mb-1">Address</h4>
                    <p className="text-[#555555]">Karachi, Pakistan</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-lg p-8 border border-[#E3C8C5]">
              <form className="space-y-4">
                <div>
                  <label className="block mb-2">Name</label>
                  <input
                    type="text"
                    required
                    className="w-full px-4 py-2 border border-[#E3C8C5] rounded-lg focus:outline-none focus:border-[#B76E79]"
                  />
                </div>
                <div>
                  <label className="block mb-2">Email</label>
                  <input
                    type="email"
                    required
                    className="w-full px-4 py-2 border border-[#E3C8C5] rounded-lg focus:outline-none focus:border-[#B76E79]"
                  />
                </div>
                <div>
                  <label className="block mb-2">Message</label>
                  <textarea
                    rows={5}
                    required
                    className="w-full px-4 py-2 border border-[#E3C8C5] rounded-lg focus:outline-none focus:border-[#B76E79]"
                  />
                </div>
                <button className="w-full px-6 py-3 bg-[#B76E79] text-white rounded-lg hover:bg-[#A45E70] transition-colors flex items-center justify-center space-x-2">
                  <span>Send Message</span>
                  <Send size={20} />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (page === 'blogs') {
    return (
      <div className="bg-[#FBF9F6] min-h-screen">
        <div className="bg-white border-b border-[#E3C8C5]">
          <div className="container mx-auto px-4 lg:px-8 py-12">
            <h1 className="text-3xl md:text-4xl text-center" style={{ fontFamily: "'Playfair Display', serif" }}>
              Our Blog
            </h1>
          </div>
        </div>
        <div className="container mx-auto px-4 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <div
                key={post.id}
                className="group cursor-pointer bg-white rounded-xl overflow-hidden border border-[#E3C8C5] hover:shadow-lg transition-all"
                onClick={() => onNavigate('blog-detail', post)}
              >
                <div className="aspect-video overflow-hidden">
                  <ImageWithFallback
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center text-sm text-[#555555] mb-3">
                    <span>{post.category}</span>
                    <span className="mx-2">•</span>
                    <span>{post.date}</span>
                  </div>
                  <h3 className="mb-3">{post.title}</h3>
                  <p className="text-[#555555] text-sm mb-4">{post.excerpt}</p>
                  <span className="text-[#B76E79] hover:underline">Read More →</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (page === 'blog-detail' && data) {
    return (
      <div className="bg-[#FBF9F6]">
        <div className="relative h-[400px] overflow-hidden">
          <ImageWithFallback
            src={data.image}
            alt={data.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#005E5B]/80 to-transparent" />
        </div>
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto -mt-32 relative z-10">
            <div className="bg-white rounded-lg p-8 md:p-12 border border-[#E3C8C5]">
              <div className="flex items-center text-sm text-[#555555] mb-4">
                <span>{data.category}</span>
                <span className="mx-2">•</span>
                <span>{data.date}</span>
                <span className="mx-2">•</span>
                <span>By {data.author}</span>
              </div>
              <h1 className="text-3xl md:text-4xl mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
                {data.title}
              </h1>
              <div className="prose max-w-none text-[#555555] leading-relaxed space-y-4">
                <p>{data.content}</p>
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut 
                  labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco 
                  laboris nisi ut aliquip ex ea commodo consequat.
                </p>
                <p>
                  Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla 
                  pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt 
                  mollit anim id est laborum.
                </p>
              </div>
            </div>
          </div>
          <div className="py-16">
            <button
              onClick={() => onNavigate('blogs')}
              className="mx-auto block px-8 py-3 border-2 border-[#B76E79] text-[#B76E79] hover:bg-[#B76E79] hover:text-white transition-colors rounded-lg"
            >
              ← Back to Blog
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (page === 'order-confirmation') {
    return (
      <div className="bg-[#FBF9F6] min-h-screen">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-2xl mx-auto text-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-12 h-12 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h1 className="text-3xl md:text-4xl mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
              Order Confirmed!
            </h1>
            <p className="text-[#555555] mb-2">Thank you for your order</p>
            <p className="mb-8">Order #12345</p>
            <div className="bg-white rounded-lg p-8 border border-[#E3C8C5] mb-8">
              <h3 className="mb-4">Order Details</h3>
              <p className="text-[#555555]">
                You will receive an email confirmation shortly with your order details and tracking information.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => onNavigate('shop')}
                className="px-8 py-3 bg-[#B76E79] text-white rounded-lg hover:bg-[#A45E70] transition-colors"
              >
                Continue Shopping
              </button>
              <button
                onClick={() => onNavigate('account')}
                className="px-8 py-3 border-2 border-[#B76E79] text-[#B76E79] hover:bg-[#B76E79] hover:text-white transition-colors rounded-lg"
              >
                View My Orders
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Policy pages
  const policyContent: { [key: string]: { title: string; content: string[] } } = {
    'shipping-policy': {
      title: 'Shipping Policy',
      content: [
        'We offer free shipping across Pakistan on all orders.',
        'Orders are processed within 1-2 business days.',
        'Delivery typically takes 3-5 business days.',
        'You will receive a tracking number once your order ships.',
      ],
    },
    'return-policy': {
      title: 'Return Policy',
      content: [
        'We offer a 7-day return policy from the date of delivery.',
        'Items must be unused and in their original packaging.',
        'Contact our customer service to initiate a return.',
        'Refunds will be processed within 7-10 business days.',
      ],
    },
    'privacy-policy': {
      title: 'Privacy Policy',
      content: [
        'We value your privacy and are committed to protecting your personal information.',
        'We collect information necessary to process your orders and improve your experience.',
        'Your information is never shared with third parties without your consent.',
        'We use industry-standard security measures to protect your data.',
      ],
    },
    'terms': {
      title: 'Terms & Conditions',
      content: [
        'By using our website, you agree to these terms and conditions.',
        'All products are subject to availability.',
        'Prices are in Pakistani Rupees and may be subject to change.',
        'We reserve the right to refuse service to anyone for any reason.',
      ],
    },
  };

  const policy = policyContent[page];
  if (policy) {
    return (
      <div className="bg-[#FBF9F6] min-h-screen">
        <div className="bg-white border-b border-[#E3C8C5]">
          <div className="container mx-auto px-4 lg:px-8 py-12">
            <h1 className="text-3xl md:text-4xl text-center" style={{ fontFamily: "'Playfair Display', serif" }}>
              {policy.title}
            </h1>
          </div>
        </div>
        <div className="container mx-auto px-4 lg:px-8 py-16">
          <div className="max-w-3xl mx-auto bg-white rounded-lg p-8 border border-[#E3C8C5]">
            <div className="space-y-4 text-[#555555]">
              {policy.content.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return null;
};
