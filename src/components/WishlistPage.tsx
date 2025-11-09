import React from 'react';
import { Heart, X } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Product } from '../data/products';

interface WishlistPageProps {
  wishlist: Product[];
  onNavigate: (page: string, data?: any) => void;
  onAddToCart: (product: Product) => void;
  onToggleWishlist: (product: Product) => void;
}

export const WishlistPage: React.FC<WishlistPageProps> = ({
  wishlist,
  onNavigate,
  onAddToCart,
  onToggleWishlist,
}) => {
  if (wishlist.length === 0) {
    return (
      <div className="bg-[#FBF9F6] min-h-screen">
        <div className="container mx-auto px-4 lg:px-8 py-16">
          <div className="max-w-md mx-auto text-center">
            <Heart size={64} className="mx-auto mb-6 text-[#B76E79]" />
            <h2 className="text-2xl mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
              Your Wishlist is Empty
            </h2>
            <p className="text-[#555555] mb-8">
              Save your favorite items here for later.
            </p>
            <button
              onClick={() => onNavigate('shop')}
              className="px-8 py-3 bg-[#B76E79] text-white rounded-lg hover:bg-[#A45E70] transition-colors"
            >
              Start Shopping
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#FBF9F6] min-h-screen">
      <div className="bg-white border-b border-[#E3C8C5]">
        <div className="container mx-auto px-4 lg:px-8 py-12">
          <h1 className="text-3xl md:text-4xl text-center" style={{ fontFamily: "'Playfair Display', serif" }}>
            My Wishlist
          </h1>
          <p className="text-center text-[#555555] mt-2">{wishlist.length} items</p>
        </div>
      </div>

      <div className="container mx-auto px-4 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {wishlist.map((product) => (
            <div
              key={product.id}
              className="group bg-white rounded-xl overflow-hidden border border-[#E3C8C5] hover:shadow-lg transition-all"
            >
              <div className="relative aspect-square overflow-hidden cursor-pointer" onClick={() => onNavigate('product', product)}>
                <ImageWithFallback
                  src={product.images[0]}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleWishlist(product);
                  }}
                  className="absolute top-4 right-4 p-2 bg-[#B76E79] text-white rounded-full hover:bg-[#A45E70] transition-colors"
                >
                  <X size={16} />
                </button>
              </div>
              <div className="p-4">
                <h3 className="mb-2 line-clamp-1">{product.name}</h3>
                <p className="text-[#005E5B] mb-4">
                  PKR {product.price.toLocaleString()}
                </p>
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
          ))}
        </div>
      </div>
    </div>
  );
};
