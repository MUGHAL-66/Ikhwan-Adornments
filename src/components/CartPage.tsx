import React, { useState } from 'react';
import { Trash2, Plus, Minus, ShoppingBag } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Product } from '../data/products';

interface CartItem extends Product {
  quantity: number;
}

interface CartPageProps {
  cart: CartItem[];
  onNavigate: (page: string) => void;
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveFromCart: (productId: string) => void;
}

export const CartPage: React.FC<CartPageProps> = ({
  cart,
  onNavigate,
  onUpdateQuantity,
  onRemoveFromCart,
}) => {
  const [couponCode, setCouponCode] = useState('');

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal > 10000 ? 0 : 250;
  const total = subtotal + shipping;

  if (cart.length === 0) {
    return (
      <div className="bg-[#FBF9F6] min-h-screen">
        <div className="container mx-auto px-4 lg:px-8 py-16">
          <div className="max-w-md mx-auto text-center">
            <ShoppingBag size={64} className="mx-auto mb-6 text-[#B76E79]" />
            <h2 className="text-2xl mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
              Your Cart is Empty
            </h2>
            <p className="text-[#555555] mb-8">
              Looks like you haven't added anything to your cart yet.
            </p>
            <button
              onClick={() => onNavigate('shop')}
              className="px-8 py-3 bg-[#B76E79] text-white rounded-lg hover:bg-[#A45E70] transition-colors"
            >
              Continue Shopping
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
            Shopping Cart
          </h1>
        </div>
      </div>

      <div className="container mx-auto px-4 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cart.map((item) => (
              <div key={item.id} className="bg-white rounded-lg p-4 md:p-6 border border-[#E3C8C5]">
                <div className="flex gap-4">
                  <div className="w-24 h-24 md:w-32 md:h-32 flex-shrink-0 rounded-lg overflow-hidden border border-[#E3C8C5]">
                    <ImageWithFallback
                      src={item.images[0]}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between">
                      <div>
                        <h3 className="mb-2">{item.name}</h3>
                        <p className="text-sm text-[#555555] mb-1">{item.material}</p>
                        <p className="text-[#005E5B]">
                          PKR {item.price.toLocaleString()}
                        </p>
                      </div>
                      <button
                        onClick={() => onRemoveFromCart(item.id)}
                        className="text-red-500 hover:text-red-700 transition-colors"
                        aria-label="Remove item"
                      >
                        <Trash2 size={20} />
                      </button>
                    </div>
                    <div className="mt-4 flex items-center space-x-4">
                      <div className="flex items-center border border-[#E3C8C5] rounded-lg overflow-hidden">
                        <button
                          onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                          className="px-3 py-1 hover:bg-[#E8D8D5] transition-colors"
                        >
                          <Minus size={16} />
                        </button>
                        <span className="px-4 py-1 border-x border-[#E3C8C5]">{item.quantity}</span>
                        <button
                          onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                          className="px-3 py-1 hover:bg-[#E8D8D5] transition-colors"
                        >
                          <Plus size={16} />
                        </button>
                      </div>
                      <span className="text-[#555555]">
                        Subtotal: PKR {(item.price * item.quantity).toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg p-6 border border-[#E3C8C5] sticky top-24">
              <h2 className="mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
                Order Summary
              </h2>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between">
                  <span className="text-[#555555]">Subtotal</span>
                  <span>PKR {subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#555555]">Shipping</span>
                  <span>{shipping === 0 ? 'Free' : `PKR ${shipping}`}</span>
                </div>
                {shipping === 0 && (
                  <p className="text-xs text-green-600">🎉 You got free shipping!</p>
                )}
                {shipping > 0 && (
                  <p className="text-xs text-[#555555]">
                    Free shipping on orders over PKR 10,000
                  </p>
                )}
                <div className="pt-4 border-t border-[#E3C8C5] flex justify-between">
                  <span>Total</span>
                  <span className="text-xl text-[#005E5B]">
                    PKR {total.toLocaleString()}
                  </span>
                </div>
              </div>

              <div className="mb-6">
                <input
                  type="text"
                  placeholder="Coupon code"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  className="w-full px-4 py-2 border border-[#E3C8C5] rounded-lg mb-2 focus:outline-none focus:border-[#B76E79]"
                />
                <button className="w-full px-4 py-2 border border-[#B76E79] text-[#B76E79] rounded-lg hover:bg-[#B76E79] hover:text-white transition-colors">
                  Apply Coupon
                </button>
              </div>

              <button
                onClick={() => onNavigate('checkout')}
                className="w-full px-6 py-3 bg-[#B76E79] text-white rounded-lg hover:bg-[#A45E70] transition-colors mb-3"
              >
                Proceed to Checkout
              </button>
              <button
                onClick={() => onNavigate('shop')}
                className="w-full px-6 py-3 border border-[#B76E79] text-[#B76E79] rounded-lg hover:bg-[#B76E79] hover:text-white transition-colors"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
