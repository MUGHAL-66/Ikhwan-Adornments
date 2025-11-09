import React, { useState } from 'react';
import { Star, Heart, Share2, ChevronLeft, ChevronRight } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Product, products } from '../data/products';

interface ProductDetailPageProps {
  product: Product;
  onNavigate: (page: string, data?: any) => void;
  onAddToCart: (product: Product) => void;
  onToggleWishlist: (product: Product) => void;
  wishlist: Product[];
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({
  product,
  onNavigate,
  onAddToCart,
  onToggleWishlist,
  wishlist,
}) => {
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'description' | 'care' | 'shipping' | 'reviews'>('description');

  const isInWishlist = wishlist.some(item => item.id === product.id);

  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const tabs = [
    { id: 'description', label: 'Description' },
    { id: 'care', label: 'Care Instructions' },
    { id: 'shipping', label: 'Shipping' },
    { id: 'reviews', label: `Reviews (${product.reviews})` },
  ];

  return (
    <div className="bg-[#FBF9F6] min-h-screen">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-[#E3C8C5]">
        <div className="container mx-auto px-4 lg:px-8 py-4">
          <div className="flex items-center space-x-2 text-sm text-[#555555]">
            <button onClick={() => onNavigate('home')} className="hover:text-[#B76E79]">
              Home
            </button>
            <span>/</span>
            <button onClick={() => onNavigate(product.category)} className="hover:text-[#B76E79] capitalize">
              {product.category}
            </button>
            <span>/</span>
            <span className="text-[#2C2C2C]">{product.name}</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Images Section */}
          <div>
            <div className="relative aspect-square rounded-2xl overflow-hidden mb-4 bg-white border border-[#E3C8C5]">
              <ImageWithFallback
                src={product.images[selectedImage]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              {product.originalPrice && (
                <div className="absolute top-6 right-6 bg-[#B76E79] text-white px-4 py-2 rounded-full">
                  Save {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
                </div>
              )}
            </div>
            {product.images.length > 1 && (
              <div className="grid grid-cols-4 gap-4">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`aspect-square rounded-lg overflow-hidden border-2 transition-all ${
                      selectedImage === index ? 'border-[#B76E79]' : 'border-[#E3C8C5] hover:border-[#B76E79]'
                    }`}
                  >
                    <ImageWithFallback
                      src={image}
                      alt={`${product.name} ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info Section */}
          <div>
            <h1 className="text-3xl md:text-4xl mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
              {product.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center mb-6">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={20}
                    className={i < Math.floor(product.rating) ? 'fill-[#B76E79] text-[#B76E79]' : 'text-gray-300'}
                  />
                ))}
              </div>
              <span className="ml-3 text-[#555555]">
                {product.rating} ({product.reviews} reviews)
              </span>
            </div>

            {/* Price */}
            <div className="mb-6">
              <div className="flex items-baseline space-x-3">
                <span className="text-3xl text-[#005E5B]">
                  PKR {product.price.toLocaleString()}
                </span>
                {product.originalPrice && (
                  <span className="text-xl text-[#555555] line-through">
                    PKR {product.originalPrice.toLocaleString()}
                  </span>
                )}
              </div>
              {!product.inStock && (
                <p className="text-red-600 mt-2">Out of Stock</p>
              )}
            </div>

            {/* Short Description */}
            <p className="text-[#555555] mb-6 leading-relaxed">
              {product.description}
            </p>

            {/* Product Details */}
            <div className="bg-white rounded-lg p-6 mb-6 border border-[#E3C8C5]">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="text-[#555555]">Material:</span>
                  <p>{product.material}</p>
                </div>
                <div>
                  <span className="text-[#555555]">Color:</span>
                  <p>{product.color}</p>
                </div>
                <div>
                  <span className="text-[#555555]">Category:</span>
                  <p className="capitalize">{product.category}</p>
                </div>
                <div>
                  <span className="text-[#555555]">Availability:</span>
                  <p className={product.inStock ? 'text-green-600' : 'text-red-600'}>
                    {product.inStock ? 'In Stock' : 'Out of Stock'}
                  </p>
                </div>
              </div>
            </div>

            {/* Quantity Selector */}
            <div className="mb-6">
              <label className="block mb-3">Quantity</label>
              <div className="flex items-center space-x-4">
                <div className="flex items-center border border-[#E3C8C5] rounded-lg overflow-hidden">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-4 py-2 hover:bg-[#E8D8D5] transition-colors"
                  >
                    -
                  </button>
                  <span className="px-6 py-2 border-x border-[#E3C8C5]">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-4 py-2 hover:bg-[#E8D8D5] transition-colors"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <button
                onClick={() => {
                  for (let i = 0; i < quantity; i++) {
                    onAddToCart(product);
                  }
                }}
                disabled={!product.inStock}
                className={`flex-1 px-8 py-4 rounded-lg transition-colors ${
                  product.inStock
                    ? 'bg-[#B76E79] text-white hover:bg-[#A45E70]'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                Add to Cart
              </button>
              <button
                onClick={() => onToggleWishlist(product)}
                className={`px-6 py-4 rounded-lg border-2 transition-colors ${
                  isInWishlist
                    ? 'bg-[#B76E79] border-[#B76E79] text-white'
                    : 'border-[#B76E79] text-[#B76E79] hover:bg-[#B76E79] hover:text-white'
                }`}
              >
                <Heart size={24} className={isInWishlist ? 'fill-current' : ''} />
              </button>
              <button className="px-6 py-4 rounded-lg border-2 border-[#E3C8C5] hover:border-[#B76E79] transition-colors">
                <Share2 size={24} />
              </button>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-[#E3C8C5]">
              <div className="text-center">
                <p className="text-sm">Free Shipping</p>
                <p className="text-xs text-[#555555]">All over Pakistan</p>
              </div>
              <div className="text-center">
                <p className="text-sm">7 Days Return</p>
                <p className="text-xs text-[#555555]">Easy returns</p>
              </div>
              <div className="text-center">
                <p className="text-sm">Secure Payment</p>
                <p className="text-xs text-[#555555]">100% safe</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs Section */}
        <div className="mt-16">
          <div className="border-b border-[#E3C8C5] mb-8">
            <div className="flex space-x-8 overflow-x-auto">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`pb-4 whitespace-nowrap transition-colors ${
                    activeTab === tab.id
                      ? 'border-b-2 border-[#B76E79] text-[#B76E79]'
                      : 'text-[#555555] hover:text-[#B76E79]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="max-w-3xl">
            {activeTab === 'description' && (
              <div>
                <h3 className="mb-4">Product Description</h3>
                <p className="text-[#555555] leading-relaxed mb-4">
                  {product.description}
                </p>
                <p className="text-[#555555] leading-relaxed">
                  Crafted with meticulous attention to detail, this exquisite piece from Ikhwan Adornments 
                  showcases the perfect blend of traditional craftsmanship and contemporary design. Each element 
                  has been carefully selected to create a timeless piece that you'll treasure for years to come.
                </p>
              </div>
            )}

            {activeTab === 'care' && (
              <div>
                <h3 className="mb-4">Care Instructions</h3>
                <ul className="space-y-3 text-[#555555]">
                  <li>• Store in a cool, dry place away from direct sunlight</li>
                  <li>• Keep away from water, perfumes, and chemicals</li>
                  <li>• Clean gently with a soft, dry cloth</li>
                  <li>• Store separately in a jewelry box to prevent scratches</li>
                  <li>• Remove before bathing, swimming, or exercising</li>
                  <li>• Apply cosmetics and perfumes before wearing jewelry</li>
                </ul>
              </div>
            )}

            {activeTab === 'shipping' && (
              <div>
                <h3 className="mb-4">Shipping Information</h3>
                <div className="space-y-4 text-[#555555]">
                  <p>
                    <strong>Free Shipping:</strong> We offer free shipping across Pakistan on all orders.
                  </p>
                  <p>
                    <strong>Delivery Time:</strong> Orders are typically delivered within 3-5 business days.
                  </p>
                  <p>
                    <strong>Order Tracking:</strong> You'll receive a tracking number once your order ships.
                  </p>
                  <p>
                    <strong>International Shipping:</strong> Currently, we only ship within Pakistan.
                  </p>
                </div>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div>
                <h3 className="mb-6">Customer Reviews</h3>
                <div className="space-y-6">
                  {[1, 2, 3].map((review) => (
                    <div key={review} className="bg-white p-6 rounded-lg border border-[#E3C8C5]">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              size={16}
                              className="fill-[#B76E79] text-[#B76E79]"
                            />
                          ))}
                        </div>
                        <span className="text-sm text-[#555555]">November {review}, 2025</span>
                      </div>
                      <h4 className="mb-2">Beautiful and Elegant</h4>
                      <p className="text-[#555555]">
                        Absolutely love this piece! The quality exceeded my expectations and it looks 
                        stunning. Highly recommend Ikhwan Adornments!
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-16">
            <h2 className="text-2xl md:text-3xl mb-8" style={{ fontFamily: "'Playfair Display', serif" }}>
              You May Also Like
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {relatedProducts.map((relatedProduct) => (
                <div
                  key={relatedProduct.id}
                  className="group bg-white rounded-xl overflow-hidden border border-[#E3C8C5] hover:shadow-lg transition-all cursor-pointer"
                  onClick={() => onNavigate('product', relatedProduct)}
                >
                  <div className="aspect-square overflow-hidden">
                    <ImageWithFallback
                      src={relatedProduct.images[0]}
                      alt={relatedProduct.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="mb-2 line-clamp-1">{relatedProduct.name}</h3>
                    <p className="text-[#005E5B]">
                      PKR {relatedProduct.price.toLocaleString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
