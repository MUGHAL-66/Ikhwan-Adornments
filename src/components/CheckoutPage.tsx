import React, { useState } from 'react';
import { CreditCard, Wallet } from 'lucide-react';
import { Product } from '../data/products';

interface CartItem extends Product {
  quantity: number;
}

interface CheckoutPageProps {
  cart: CartItem[];
  onNavigate: (page: string) => void;
  onPlaceOrder: () => void;
}

export const CheckoutPage: React.FC<CheckoutPageProps> = ({ cart, onNavigate, onPlaceOrder }) => {
  const [step, setStep] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'card'>('cod');

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal > 10000 ? 0 : 250;
  const total = subtotal + shipping;

  const handlePlaceOrder = () => {
    onPlaceOrder();
    onNavigate('order-confirmation');
  };

  return (
    <div className="bg-[#FBF9F6] min-h-screen">
      <div className="bg-white border-b border-[#E3C8C5]">
        <div className="container mx-auto px-4 lg:px-8 py-12">
          <h1 className="text-3xl md:text-4xl text-center" style={{ fontFamily: "'Playfair Display', serif" }}>
            Checkout
          </h1>
        </div>
      </div>

      <div className="container mx-auto px-4 lg:px-8 py-12">
        {/* Progress Bar */}
        <div className="mb-12">
          <div className="flex items-center justify-center max-w-2xl mx-auto">
            {[1, 2, 3].map((s) => (
              <React.Fragment key={s}>
                <div className="flex flex-col items-center">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      step >= s ? 'bg-[#B76E79] text-white' : 'bg-gray-300 text-gray-600'
                    }`}
                  >
                    {s}
                  </div>
                  <span className="text-xs mt-2">
                    {s === 1 ? 'Information' : s === 2 ? 'Shipping' : 'Payment'}
                  </span>
                </div>
                {s < 3 && (
                  <div className={`w-24 h-1 ${step > s ? 'bg-[#B76E79]' : 'bg-gray-300'}`} />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form Section */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg p-6 md:p-8 border border-[#E3C8C5]">
              <h2 className="mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
                Customer Information
              </h2>
              <form className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block mb-2">First Name *</label>
                    <input
                      type="text"
                      required
                      className="w-full px-4 py-2 border border-[#E3C8C5] rounded-lg focus:outline-none focus:border-[#B76E79]"
                    />
                  </div>
                  <div>
                    <label className="block mb-2">Last Name *</label>
                    <input
                      type="text"
                      required
                      className="w-full px-4 py-2 border border-[#E3C8C5] rounded-lg focus:outline-none focus:border-[#B76E79]"
                    />
                  </div>
                </div>
                <div>
                  <label className="block mb-2">Email *</label>
                  <input
                    type="email"
                    required
                    className="w-full px-4 py-2 border border-[#E3C8C5] rounded-lg focus:outline-none focus:border-[#B76E79]"
                  />
                </div>
                <div>
                  <label className="block mb-2">Phone Number *</label>
                  <input
                    type="tel"
                    required
                    className="w-full px-4 py-2 border border-[#E3C8C5] rounded-lg focus:outline-none focus:border-[#B76E79]"
                  />
                </div>

                <h2 className="mt-8 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
                  Shipping Address
                </h2>
                <div>
                  <label className="block mb-2">Address *</label>
                  <input
                    type="text"
                    required
                    className="w-full px-4 py-2 border border-[#E3C8C5] rounded-lg focus:outline-none focus:border-[#B76E79]"
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block mb-2">City *</label>
                    <input
                      type="text"
                      required
                      className="w-full px-4 py-2 border border-[#E3C8C5] rounded-lg focus:outline-none focus:border-[#B76E79]"
                    />
                  </div>
                  <div>
                    <label className="block mb-2">Province *</label>
                    <select className="w-full px-4 py-2 border border-[#E3C8C5] rounded-lg focus:outline-none focus:border-[#B76E79]">
                      <option>Sindh</option>
                      <option>Punjab</option>
                      <option>KPK</option>
                      <option>Balochistan</option>
                    </select>
                  </div>
                  <div>
                    <label className="block mb-2">Postal Code *</label>
                    <input
                      type="text"
                      required
                      className="w-full px-4 py-2 border border-[#E3C8C5] rounded-lg focus:outline-none focus:border-[#B76E79]"
                    />
                  </div>
                </div>

                <h2 className="mt-8 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
                  Payment Method
                </h2>
                <div className="space-y-4">
                  <label className="flex items-center p-4 border-2 border-[#E3C8C5] rounded-lg cursor-pointer hover:border-[#B76E79] transition-colors">
                    <input
                      type="radio"
                      name="payment"
                      value="cod"
                      checked={paymentMethod === 'cod'}
                      onChange={() => setPaymentMethod('cod')}
                      className="mr-3 accent-[#B76E79]"
                    />
                    <Wallet className="mr-3 text-[#B76E79]" />
                    <div>
                      <p>Cash on Delivery</p>
                      <p className="text-sm text-[#555555]">Pay when you receive your order</p>
                    </div>
                  </label>
                  <label className="flex items-center p-4 border-2 border-[#E3C8C5] rounded-lg cursor-pointer hover:border-[#B76E79] transition-colors">
                    <input
                      type="radio"
                      name="payment"
                      value="card"
                      checked={paymentMethod === 'card'}
                      onChange={() => setPaymentMethod('card')}
                      className="mr-3 accent-[#B76E79]"
                    />
                    <CreditCard className="mr-3 text-[#B76E79]" />
                    <div>
                      <p>Credit/Debit Card</p>
                      <p className="text-sm text-[#555555]">Secure payment via card</p>
                    </div>
                  </label>
                </div>

                {paymentMethod === 'card' && (
                  <div className="mt-4 space-y-4 p-4 bg-[#E8D8D5]/20 rounded-lg">
                    <div>
                      <label className="block mb-2">Card Number</label>
                      <input
                        type="text"
                        placeholder="1234 5678 9012 3456"
                        className="w-full px-4 py-2 border border-[#E3C8C5] rounded-lg focus:outline-none focus:border-[#B76E79]"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block mb-2">Expiry Date</label>
                        <input
                          type="text"
                          placeholder="MM/YY"
                          className="w-full px-4 py-2 border border-[#E3C8C5] rounded-lg focus:outline-none focus:border-[#B76E79]"
                        />
                      </div>
                      <div>
                        <label className="block mb-2">CVV</label>
                        <input
                          type="text"
                          placeholder="123"
                          className="w-full px-4 py-2 border border-[#E3C8C5] rounded-lg focus:outline-none focus:border-[#B76E79]"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </form>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg p-6 border border-[#E3C8C5] sticky top-24">
              <h2 className="mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
                Order Summary
              </h2>
              <div className="space-y-4 mb-6 max-h-60 overflow-y-auto">
                {cart.map((item) => (
                  <div key={item.id} className="flex items-center space-x-3 pb-4 border-b border-[#E3C8C5]">
                    <div className="w-16 h-16 bg-gray-100 rounded-lg flex-shrink-0" />
                    <div className="flex-1">
                      <p className="text-sm line-clamp-1">{item.name}</p>
                      <p className="text-xs text-[#555555]">Qty: {item.quantity}</p>
                    </div>
                    <p className="text-sm">PKR {(item.price * item.quantity).toLocaleString()}</p>
                  </div>
                ))}
              </div>
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-[#555555]">Subtotal</span>
                  <span>PKR {subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-[#555555]">Shipping</span>
                  <span>{shipping === 0 ? 'Free' : `PKR ${shipping}`}</span>
                </div>
                <div className="pt-3 border-t border-[#E3C8C5] flex justify-between">
                  <span>Total</span>
                  <span className="text-xl text-[#005E5B]">
                    PKR {total.toLocaleString()}
                  </span>
                </div>
              </div>
              <button
                onClick={handlePlaceOrder}
                className="w-full px-6 py-3 bg-[#B76E79] text-white rounded-lg hover:bg-[#A45E70] transition-colors"
              >
                Place Order
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
