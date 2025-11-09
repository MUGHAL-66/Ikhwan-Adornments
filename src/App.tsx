import React, { useState, useEffect } from 'react';
import { AnnouncementBar } from './components/AnnouncementBar';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './components/HomePage';
import { ShopPage } from './components/ShopPage';
import { ProductDetailPage } from './components/ProductDetailPage';
import { CartPage } from './components/CartPage';
import { CheckoutPage } from './components/CheckoutPage';
import { WishlistPage } from './components/WishlistPage';
import { AuthPages } from './components/AuthPages';
import { StaticPages } from './components/StaticPages';
import { AdminPages } from './components/AdminPages';
import { Product } from './data/products';
import { Toaster, toast } from 'sonner@2.0.3';

interface CartItem extends Product {
  quantity: number;
}

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [pageData, setPageData] = useState<any>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<Product[]>([]);

  // Scroll to top on page navigation
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  const handleNavigate = (page: string, data?: any) => {
    setCurrentPage(page);
    setPageData(data);
  };

  const handleAddToCart = (product: Product) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id);
      if (existingItem) {
        toast.success('Quantity updated in cart');
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      } else {
        toast.success('Added to cart');
        return [...prevCart, { ...product, quantity: 1 }];
      }
    });
  };

  const handleUpdateQuantity = (productId: string, quantity: number) => {
    if (quantity < 1) {
      handleRemoveFromCart(productId);
      return;
    }
    setCart((prevCart) =>
      prevCart.map((item) => (item.id === productId ? { ...item, quantity } : item))
    );
  };

  const handleRemoveFromCart = (productId: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== productId));
    toast.success('Removed from cart');
  };

  const handleToggleWishlist = (product: Product) => {
    setWishlist((prevWishlist) => {
      const isInWishlist = prevWishlist.some((item) => item.id === product.id);
      if (isInWishlist) {
        toast.success('Removed from wishlist');
        return prevWishlist.filter((item) => item.id !== product.id);
      } else {
        toast.success('Added to wishlist');
        return [...prevWishlist, product];
      }
    });
  };

  const handlePlaceOrder = () => {
    setCart([]);
  };

  const handleLogin = () => {
    setCurrentPage('account');
  };

  const renderPage = () => {
    // Homepage
    if (currentPage === 'home') {
      return (
        <HomePage
          onNavigate={handleNavigate}
          onAddToCart={handleAddToCart}
          onToggleWishlist={handleToggleWishlist}
          wishlist={wishlist}
        />
      );
    }

    // Shop pages
    if (currentPage === 'shop' || currentPage === 'necklaces' || currentPage === 'earrings' || 
        currentPage === 'rings' || currentPage === 'bracelets') {
      return (
        <ShopPage
          category={currentPage === 'shop' ? undefined : currentPage}
          onNavigate={handleNavigate}
          onAddToCart={handleAddToCart}
          onToggleWishlist={handleToggleWishlist}
          wishlist={wishlist}
        />
      );
    }

    // Product detail
    if (currentPage === 'product' && pageData) {
      return (
        <ProductDetailPage
          product={pageData}
          onNavigate={handleNavigate}
          onAddToCart={handleAddToCart}
          onToggleWishlist={handleToggleWishlist}
          wishlist={wishlist}
        />
      );
    }

    // Cart
    if (currentPage === 'cart') {
      return (
        <CartPage
          cart={cart}
          onNavigate={handleNavigate}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveFromCart={handleRemoveFromCart}
        />
      );
    }

    // Checkout
    if (currentPage === 'checkout') {
      return (
        <CheckoutPage
          cart={cart}
          onNavigate={handleNavigate}
          onPlaceOrder={handlePlaceOrder}
        />
      );
    }

    // Wishlist
    if (currentPage === 'wishlist') {
      return (
        <WishlistPage
          wishlist={wishlist}
          onNavigate={handleNavigate}
          onAddToCart={handleAddToCart}
          onToggleWishlist={handleToggleWishlist}
        />
      );
    }

    // Auth pages
    if (currentPage === 'login' || currentPage === 'signup' || currentPage === 'account') {
      return (
        <AuthPages
          page={currentPage as 'login' | 'signup' | 'account'}
          onNavigate={handleNavigate}
          onLogin={handleLogin}
        />
      );
    }

    // Admin pages
    if (currentPage === 'admin') {
      return <AdminPages />;
    }

    // Static pages (About, Contact, Blogs, Blog Detail, Order Confirmation, Policies)
    if (['about', 'contact', 'blogs', 'blog-detail', 'order-confirmation',
         'shipping-policy', 'return-policy', 'privacy-policy', 'terms'].includes(currentPage)) {
      return (
        <StaticPages
          page={currentPage}
          data={pageData}
          onNavigate={handleNavigate}
        />
      );
    }

    // Default fallback
    return (
      <HomePage
        onNavigate={handleNavigate}
        onAddToCart={handleAddToCart}
        onToggleWishlist={handleToggleWishlist}
        wishlist={wishlist}
      />
    );
  };

  // Admin page has its own layout
  if (currentPage === 'admin') {
    return (
      <div className="min-h-screen">
        <Toaster position="top-right" richColors />
        {renderPage()}
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Toaster position="top-right" richColors />
      <AnnouncementBar />
      <Header
        currentPage={currentPage}
        onNavigate={handleNavigate}
        cartCount={cart.reduce((sum, item) => sum + item.quantity, 0)}
        wishlistCount={wishlist.length}
      />
      <main className="flex-1">
        {renderPage()}
      </main>
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}

export default App;
