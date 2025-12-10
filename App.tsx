import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProductList } from './components/ProductList';
import { ProductModal } from './components/ProductModal';
import { CartDrawer } from './components/CartDrawer';
import { AIAssistant } from './components/AIAssistant';
import { PRODUCTS } from './constants';
import { Product, CartItem } from './types';

function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const handleAddToCart = (newItem: CartItem) => {
    setCartItems(prev => {
      // Check if item already exists with exact same specs
      const existingIndex = prev.findIndex(
        item => item.id === newItem.id && 
                item.selectedColor === newItem.selectedColor && 
                item.selectedStorage === newItem.selectedStorage
      );

      if (existingIndex >= 0) {
        const updated = [...prev];
        updated[existingIndex].quantity += 1;
        return updated;
      }
      return [...prev, newItem];
    });
    setIsCartOpen(true);
  };

  const handleRemoveFromCart = (id: string, color: string, storage: string) => {
    setCartItems(prev => prev.filter(
      item => !(item.id === id && item.selectedColor === color && item.selectedStorage === storage)
    ));
  };

  const totalItems = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#f5f5f7]">
      <Navbar 
        cartCount={totalItems} 
        onOpenCart={() => setIsCartOpen(true)} 
      />
      
      <main>
        <Hero />
        <ProductList 
          products={PRODUCTS} 
          onSelectProduct={setSelectedProduct} 
        />
      </main>

      <footer className="bg-gray-100 py-12 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 text-center">
            <p className="text-gray-500 text-sm">
                Copyright © 2024 iStore Premium. All rights reserved. <br/>
                This is a demo application created with React, Tailwind, and Gemini API.
            </p>
        </div>
      </footer>

      {/* Overlays */}
      <ProductModal 
        product={selectedProduct} 
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />
      
      <CartDrawer 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onRemoveItem={handleRemoveFromCart}
      />

      <AIAssistant />
    </div>
  );
}

export default App;