import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Star, Truck, Shield, Clock, RotateCcw } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { products, getBestSellers } from '../data/products';
import { blogPosts } from '../data/blogs';
import { Product } from '../data/products';

interface HomePageProps {
  onNavigate: (page: string, data?: any) => void;
  onAddToCart: (product: Product) => void;
  onToggleWishlist: (product: Product) => void;
  wishlist: Product[];
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate, onAddToCart, onToggleWishlist, wishlist }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const heroSlides = [
    {
      image: 'https://images.unsplash.com/photo-1758995115857-2de1eb6283d0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBnb2xkJTIwbmVja2xhY2UlMjBqZXdlbHJ5fGVufDF8fHx8MTc2MjcxMTk5MXww&ixlib=rb-4.1.0&q=80&w=1080',
      title: 'Timeless Elegance',
      subtitle: 'Discover Our New Collection',
    },
    {
      image: 'https://images.unsplash.com/photo-1741885177676-98cd52bd6484?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHdlYXJpbmclMjBqZXdlbHJ5fGVufDF8fHx8MTc2MjY3MjkwMHww&ixlib=rb-4.1.0&q=80&w=1080',
      title: 'Crafted With Love',
      subtitle: 'Exquisite Designs for Every Occasion',
    },
    {
      image: 'https://images.unsplash.com/photo-1758995115867-4ef47c98824e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqZXdlbHJ5JTIwZGlzcGxheSUyMGx1eHVyeXxlbnwxfHx8fDE3NjI2ODUxMTF8MA&ixlib=rb-4.1.0&q=80&w=1080',
      title: 'Luxury Redefined',
      subtitle: 'Premium Artificial Jewellery',
    },
  ];

  const testimonials = [
    {
      name: 'Ayesha Rahman',
      image: 'https://images.unsplash.com/photo-1741885177676-98cd52bd6484?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHdlYXJpbmclMjBqZXdlbHJ5fGVufDF8fHx8MTc2MjY3MjkwMHww&ixlib=rb-4.1.0&q=80&w=1080',
      text: 'Absolutely stunning pieces! The quality is exceptional and the designs are so elegant. I receive compliments every time I wear them.',
      rating: 5,
    },
    {
      name: 'Sana Malik',
      image: 'https://images.unsplash.com/photo-1741885177676-98cd52bd6484?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHdlYXJpbmclMjBqZXdlbHJ5fGVufDF8fHx8MTc2MjY3MjkwMHww&ixlib=rb-4.1.0&q=80&w=1080',
      text: 'My go-to place for special occasion jewellery. The craftsmanship is beautiful and customer service is excellent!',
      rating: 5,
    },
    {
      name: 'Zara Ahmed',
      image: 'https://images.unsplash.com/photo-1741885177676-98cd52bd6484?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHdlYXJpbmclMjBqZXdlbHJ5fGVufDF8fHx8MTc2MjY3MjkwMHww&ixlib=rb-4.1.0&q=80&w=1080',
      text: 'The perfect blend of tradition and modernity. I love how versatile the pieces are!',
      rating: 5,
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [heroSlides.length]);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);

  const bestSellers = getBestSellers();

  return (
    <div className="bg-[#FBF9F6]">
      {/* Hero Slider */}
      <section className="relative h-[500px] md:h-[600px] lg:h-[700px] overflow-hidden">
        {heroSlides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <div className="relative w-full h-full">
              <ImageWithFallback
                src={slide.image}
                alt={slide.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#005E5B]/70 to-[#E8D8D5]/30" />
              <div className="absolute inset-0 flex items-center justify-center text-center text-white px-4">
                <div>
                  <h1 className="text-4xl md:text-5xl lg:text-6xl mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
                    {slide.title}
                  </h1>
                  <p className="text-xl md:text-2xl mb-8">{slide.subtitle}</p>
                  <button
                    onClick={() => onNavigate('shop')}
                    className="px-8 py-3 bg-[#B76E79] hover:bg-[#A45E70] transition-colors rounded-lg"
                  >
                    Shop Now
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full transition-colors"
          aria-label="Previous slide"
        >
          <ChevronLeft className="text-[#005E5B]" size={24} />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full transition-colors"
          aria-label="Next slide"
        >
          <ChevronRight className="text-[#005E5B]" size={24} />
        </button>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex space-x-2">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-2 h-2 rounded-full transition-all ${
                index === currentSlide ? 'bg-white w-8' : 'bg-white/50'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </section>

      {/* Brand Story */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
              Our Story
            </h2>
            <p className="text-[#555555] mb-8 leading-relaxed">
              At Ikhwan Adornments, we believe that every woman deserves to feel beautiful and confident. 
              Our carefully curated collection of artificial jewellery combines timeless elegance with 
              contemporary design, crafted with meticulous attention to detail. Each piece tells a story 
              of heritage, artistry, and the celebration of feminine grace.
            </p>
            <button
              onClick={() => onNavigate('about')}
              className="px-8 py-3 border-2 border-[#B76E79] text-[#B76E79] hover:bg-[#B76E79] hover:text-white transition-colors rounded-lg"
            >
              Explore Our Story
            </button>
          </div>
        </div>
      </section>

      {/* Featured Collections */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <h2 className="text-3xl md:text-4xl text-center mb-12" style={{ fontFamily: "'Playfair Display', serif" }}>
            Shop By Category
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {[
              { name: 'Necklaces', image: 'https://images.unsplash.com/photo-1758995115857-2de1eb6283d0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBnb2xkJTIwbmVja2xhY2UlMjBqZXdlbHJ5fGVufDF8fHx8MTc2MjcxMTk5MXww&ixlib=rb-4.1.0&q=80&w=1080', path: 'necklaces' },
              { name: 'Earrings', image: 'https://images.unsplash.com/photo-1684439673104-f5d22791c71a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwZWFycmluZ3MlMjBqZXdlbHJ5fGVufDF8fHx8MTc2MjY5OTg5NXww&ixlib=rb-4.1.0&q=80&w=1080', path: 'earrings' },
              { name: 'Rings', image: 'https://images.unsplash.com/photo-1638382874453-6f93c3b4b36a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjByaW5ncyUyMGpld2Vscnl8ZW58MXx8fHwxNzYyNjMwNTgxfDA&ixlib=rb-4.1.0&q=80&w=1080', path: 'rings' },
              { name: 'Bracelets', image: 'https://images.unsplash.com/photo-1689397136362-dce64e557fcc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb2xkJTIwYnJhY2VsZXQlMjBqZXdlbHJ5fGVufDF8fHx8MTc2MjY1NDg1M3ww&ixlib=rb-4.1.0&q=80&w=1080', path: 'bracelets' },
            ].map((category) => (
              <button
                key={category.name}
                onClick={() => onNavigate(category.path)}
                className="group relative overflow-hidden rounded-xl border-2 border-[#E3C8C5] hover:border-[#B76E79] transition-all duration-300"
              >
                <div className="aspect-square relative overflow-hidden">
                  <ImageWithFallback
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#005E5B]/70 to-transparent" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center text-white">
                      <h3 className="text-xl md:text-2xl mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                        {category.name}
                      </h3>
                      <span className="text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                        Shop Now
                      </span>
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Best Sellers */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <h2 className="text-3xl md:text-4xl text-center mb-12" style={{ fontFamily: "'Playfair Display', serif" }}>
            Best Sellers
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
            {bestSellers.map((product) => {
              const isInWishlist = wishlist.some(item => item.id === product.id);
              return (
                <div
                  key={product.id}
                  className="group bg-white rounded-xl overflow-hidden border border-[#E3C8C5] hover:shadow-lg transition-all duration-300"
                >
                  <div className="relative aspect-square overflow-hidden cursor-pointer" onClick={() => onNavigate('product', product)}>
                    <ImageWithFallback
                      src={product.images[0]}
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    {product.originalPrice && (
                      <div className="absolute top-4 right-4 bg-[#B76E79] text-white px-3 py-1 rounded-full text-sm">
                        Sale
                      </div>
                    )}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleWishlist(product);
                      }}
                      className={`absolute top-4 left-4 p-2 rounded-full transition-all ${
                        isInWishlist ? 'bg-[#B76E79] text-white' : 'bg-white text-[#2C2C2C] hover:bg-[#B76E79] hover:text-white'
                      }`}
                    >
                      ♥
                    </button>
                  </div>
                  <div className="p-4">
                    <h3 className="mb-2 line-clamp-1">{product.name}</h3>
                    <div className="flex items-center mb-2">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          size={14}
                          className={i < Math.floor(product.rating) ? 'fill-[#B76E79] text-[#B76E79]' : 'text-gray-300'}
                        />
                      ))}
                      <span className="ml-2 text-xs text-[#555555]">({product.reviews})</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-[#005E5B]">PKR {product.price.toLocaleString()}</span>
                        {product.originalPrice && (
                          <span className="ml-2 text-sm text-[#555555] line-through">
                            PKR {product.originalPrice.toLocaleString()}
                          </span>
                        )}
                      </div>
                    </div>
                    <button
                      onClick={() => onAddToCart(product)}
                      className="w-full mt-4 px-4 py-2 bg-[#B76E79] text-white rounded-lg hover:bg-[#A45E70] transition-colors"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-12 bg-[#E8D8D5]/30">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Shield, title: 'Premium Quality', desc: 'Crafted with care' },
              { icon: Truck, title: 'Fast Delivery', desc: 'All across Pakistan' },
              { icon: Clock, title: '24/7 Support', desc: 'We\'re here to help' },
              { icon: RotateCcw, title: 'Easy Returns', desc: '7 days return policy' },
            ].map((badge, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 mb-4 bg-[#B76E79] text-white rounded-full">
                  <badge.icon size={32} />
                </div>
                <h4 className="mb-2">{badge.title}</h4>
                <p className="text-sm text-[#555555]">{badge.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <h2 className="text-3xl md:text-4xl text-center mb-12" style={{ fontFamily: "'Playfair Display', serif" }}>
            What Our Customers Say
          </h2>
          <div className="max-w-4xl mx-auto">
            <div className="bg-[#E8D8D5]/30 rounded-2xl p-8 md:p-12">
              <div className="flex flex-col items-center text-center">
                <ImageWithFallback
                  src={testimonials[currentTestimonial].image}
                  alt={testimonials[currentTestimonial].name}
                  className="w-20 h-20 rounded-full object-cover mb-6"
                />
                <div className="flex mb-4">
                  {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                    <Star key={i} size={20} className="fill-[#B76E79] text-[#B76E79]" />
                  ))}
                </div>
                <p className="text-lg text-[#2C2C2C] mb-6 italic">
                  "{testimonials[currentTestimonial].text}"
                </p>
                <h4>{testimonials[currentTestimonial].name}</h4>
              </div>
              <div className="flex justify-center space-x-2 mt-8">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentTestimonial(index)}
                    className={`w-2 h-2 rounded-full transition-all ${
                      index === currentTestimonial ? 'bg-[#B76E79] w-8' : 'bg-[#E3C8C5]'
                    }`}
                    aria-label={`View testimonial ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Preview */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <h2 className="text-3xl md:text-4xl text-center mb-12" style={{ fontFamily: "'Playfair Display', serif" }}>
            From Our Blog
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <div
                key={post.id}
                className="group cursor-pointer bg-[#FBF9F6] rounded-xl overflow-hidden border border-[#E3C8C5] hover:shadow-lg transition-all"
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
                  <h3 className="mb-3 line-clamp-2">{post.title}</h3>
                  <p className="text-[#555555] text-sm mb-4 line-clamp-2">{post.excerpt}</p>
                  <span className="text-[#B76E79] hover:underline">Read More →</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Instagram Feed */}
      <section className="py-16">
        <div className="container mx-auto px-4 lg:px-8">
          <h2 className="text-3xl md:text-4xl text-center mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
            Follow Us on Instagram
          </h2>
          <p className="text-center text-[#555555] mb-12">@ikhwanadornments</p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {products.slice(0, 6).map((product, index) => (
              <div key={index} className="group relative aspect-square overflow-hidden rounded-lg cursor-pointer">
                <ImageWithFallback
                  src={product.images[0]}
                  alt={`Instagram post ${index + 1}`}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-[#005E5B]/0 group-hover:bg-[#005E5B]/60 transition-all duration-300 flex items-center justify-center">
                  <span className="text-white opacity-0 group-hover:opacity-100 transition-opacity">
                    Shop This Look
                  </span>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <button className="px-8 py-3 border-2 border-[#B76E79] text-[#B76E79] hover:bg-[#B76E79] hover:text-white transition-colors rounded-lg">
              Follow @ikhwanadornments
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
