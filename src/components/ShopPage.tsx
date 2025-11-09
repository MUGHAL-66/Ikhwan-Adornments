import React, { useState, useMemo } from 'react';
import { Star, SlidersHorizontal, X } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { products, Product } from '../data/products';

interface ShopPageProps {
  category?: string;
  onNavigate: (page: string, data?: any) => void;
  onAddToCart: (product: Product) => void;
  onToggleWishlist: (product: Product) => void;
  wishlist: Product[];
}

export const ShopPage: React.FC<ShopPageProps> = ({ 
  category, 
  onNavigate, 
  onAddToCart, 
  onToggleWishlist, 
  wishlist 
}) => {
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    priceRange: 'all' as 'all' | 'under-5000' | '5000-10000' | 'above-10000',
    color: 'all' as 'all' | 'gold' | 'silver' | 'rose-gold',
    material: 'all' as string,
    availability: 'all' as 'all' | 'in-stock' | 'out-of-stock',
    sortBy: 'featured' as 'featured' | 'price-low' | 'price-high' | 'newest',
  });

  const categoryTitle = category 
    ? category.charAt(0).toUpperCase() + category.slice(1)
    : 'All Products';

  const filteredProducts = useMemo(() => {
    let filtered = category && category !== 'shop'
      ? products.filter(p => p.category === category)
      : products;

    // Price filter
    if (filters.priceRange === 'under-5000') {
      filtered = filtered.filter(p => p.price < 5000);
    } else if (filters.priceRange === '5000-10000') {
      filtered = filtered.filter(p => p.price >= 5000 && p.price <= 10000);
    } else if (filters.priceRange === 'above-10000') {
      filtered = filtered.filter(p => p.price > 10000);
    }

    // Color filter
    if (filters.color !== 'all') {
      const colorMap: { [key: string]: string } = {
        'gold': 'Gold',
        'silver': 'Silver',
        'rose-gold': 'Rose Gold',
      };
      filtered = filtered.filter(p => p.color.includes(colorMap[filters.color]));
    }

    // Availability filter
    if (filters.availability === 'in-stock') {
      filtered = filtered.filter(p => p.inStock);
    } else if (filters.availability === 'out-of-stock') {
      filtered = filtered.filter(p => !p.inStock);
    }

    // Sorting
    if (filters.sortBy === 'price-low') {
      filtered = [...filtered].sort((a, b) => a.price - b.price);
    } else if (filters.sortBy === 'price-high') {
      filtered = [...filtered].sort((a, b) => b.price - a.price);
    } else if (filters.sortBy === 'newest') {
      filtered = [...filtered].sort((a, b) => (b.isNewArrival ? 1 : 0) - (a.isNewArrival ? 1 : 0));
    }

    return filtered;
  }, [category, filters]);

  const resetFilters = () => {
    setFilters({
      priceRange: 'all',
      color: 'all',
      material: 'all',
      availability: 'all',
      sortBy: 'featured',
    });
  };

  return (
    <div className="bg-[#FBF9F6] min-h-screen">
      {/* Page Header */}
      <div className="bg-white border-b border-[#E3C8C5]">
        <div className="container mx-auto px-4 lg:px-8 py-12">
          <h1 className="text-3xl md:text-4xl text-center" style={{ fontFamily: "'Playfair Display', serif" }}>
            {categoryTitle}
          </h1>
          <p className="text-center text-[#555555] mt-2">
            {filteredProducts.length} {filteredProducts.length === 1 ? 'Product' : 'Products'}
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <div className="lg:w-64 flex-shrink-0">
            <div className="lg:sticky lg:top-24">
              <div className="flex items-center justify-between mb-6">
                <h2 className="flex items-center gap-2">
                  <SlidersHorizontal size={20} />
                  Filters
                </h2>
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className="lg:hidden p-2 hover:bg-[#E8D8D5] rounded-lg transition-colors"
                >
                  {showFilters ? <X size={20} /> : <SlidersHorizontal size={20} />}
                </button>
              </div>

              <div className={`space-y-6 ${showFilters ? 'block' : 'hidden lg:block'}`}>
                {/* Category Filter */}
                <div className="bg-white p-4 rounded-lg border border-[#E3C8C5]">
                  <h3 className="mb-3">Category</h3>
                  <div className="space-y-2">
                    {['all', 'necklaces', 'earrings', 'rings', 'bracelets'].map((cat) => (
                      <button
                        key={cat}
                        onClick={() => onNavigate(cat === 'all' ? 'shop' : cat)}
                        className={`block w-full text-left px-3 py-2 rounded transition-colors ${
                          (cat === 'all' && !category) || category === cat
                            ? 'bg-[#B76E79] text-white'
                            : 'hover:bg-[#E8D8D5]'
                        }`}
                      >
                        {cat === 'all' ? 'All Products' : cat.charAt(0).toUpperCase() + cat.slice(1)}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Price Range */}
                <div className="bg-white p-4 rounded-lg border border-[#E3C8C5]">
                  <h3 className="mb-3">Price Range</h3>
                  <div className="space-y-2">
                    {[
                      { value: 'all', label: 'All Prices' },
                      { value: 'under-5000', label: 'Under PKR 5,000' },
                      { value: '5000-10000', label: 'PKR 5,000 - 10,000' },
                      { value: 'above-10000', label: 'Above PKR 10,000' },
                    ].map((option) => (
                      <label key={option.value} className="flex items-center cursor-pointer hover:bg-[#E8D8D5] px-3 py-2 rounded transition-colors">
                        <input
                          type="radio"
                          name="priceRange"
                          checked={filters.priceRange === option.value}
                          onChange={() => setFilters({ ...filters, priceRange: option.value as any })}
                          className="mr-3 accent-[#B76E79]"
                        />
                        <span className="text-sm">{option.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Color Filter */}
                <div className="bg-white p-4 rounded-lg border border-[#E3C8C5]">
                  <h3 className="mb-3">Color</h3>
                  <div className="space-y-2">
                    {[
                      { value: 'all', label: 'All Colors' },
                      { value: 'gold', label: 'Gold' },
                      { value: 'silver', label: 'Silver' },
                      { value: 'rose-gold', label: 'Rose Gold' },
                    ].map((option) => (
                      <label key={option.value} className="flex items-center cursor-pointer hover:bg-[#E8D8D5] px-3 py-2 rounded transition-colors">
                        <input
                          type="radio"
                          name="color"
                          checked={filters.color === option.value}
                          onChange={() => setFilters({ ...filters, color: option.value as any })}
                          className="mr-3 accent-[#B76E79]"
                        />
                        <span className="text-sm">{option.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Availability */}
                <div className="bg-white p-4 rounded-lg border border-[#E3C8C5]">
                  <h3 className="mb-3">Availability</h3>
                  <div className="space-y-2">
                    {[
                      { value: 'all', label: 'All Products' },
                      { value: 'in-stock', label: 'In Stock' },
                      { value: 'out-of-stock', label: 'Out of Stock' },
                    ].map((option) => (
                      <label key={option.value} className="flex items-center cursor-pointer hover:bg-[#E8D8D5] px-3 py-2 rounded transition-colors">
                        <input
                          type="radio"
                          name="availability"
                          checked={filters.availability === option.value}
                          onChange={() => setFilters({ ...filters, availability: option.value as any })}
                          className="mr-3 accent-[#B76E79]"
                        />
                        <span className="text-sm">{option.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <button
                  onClick={resetFilters}
                  className="w-full px-4 py-2 border border-[#B76E79] text-[#B76E79] hover:bg-[#B76E79] hover:text-white rounded-lg transition-colors"
                >
                  Reset Filters
                </button>
              </div>
            </div>
          </div>

          {/* Products Grid */}
          <div className="flex-1">
            {/* Sort By */}
            <div className="flex items-center justify-between mb-6">
              <span className="text-[#555555]">{filteredProducts.length} products</span>
              <select
                value={filters.sortBy}
                onChange={(e) => setFilters({ ...filters, sortBy: e.target.value as any })}
                className="px-4 py-2 border border-[#E3C8C5] rounded-lg focus:outline-none focus:border-[#B76E79] bg-white"
              >
                <option value="featured">Featured</option>
                <option value="newest">Newest</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
            </div>

            {/* Products */}
            {filteredProducts.length === 0 ? (
              <div className="text-center py-16">
                <p className="text-[#555555] mb-4">No products found matching your criteria.</p>
                <button
                  onClick={resetFilters}
                  className="px-6 py-2 bg-[#B76E79] text-white rounded-lg hover:bg-[#A45E70] transition-colors"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 lg:gap-6">
                {filteredProducts.map((product) => {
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
                        {!product.inStock && (
                          <div className="absolute top-4 right-4 bg-[#555555] text-white px-3 py-1 rounded-full text-sm">
                            Sold Out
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
                        <div className="mb-4">
                          <span className="text-[#005E5B]">PKR {product.price.toLocaleString()}</span>
                          {product.originalPrice && (
                            <span className="ml-2 text-sm text-[#555555] line-through">
                              PKR {product.originalPrice.toLocaleString()}
                            </span>
                          )}
                        </div>
                        <button
                          onClick={() => onAddToCart(product)}
                          disabled={!product.inStock}
                          className={`w-full px-4 py-2 rounded-lg transition-colors ${
                            product.inStock
                              ? 'bg-[#B76E79] text-white hover:bg-[#A45E70]'
                              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                          }`}
                        >
                          {product.inStock ? 'Add to Cart' : 'Out of Stock'}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
