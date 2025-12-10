import React from 'react';
import { ShoppingBag, Apple, Menu, X } from 'lucide-react';
import { CartItem } from '../types';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ cartCount, onOpenCart }) => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-200 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-12">
          
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center cursor-pointer hover:opacity-70 transition-opacity">
            <Apple className="h-5 w-5 text-black" />
            <span className="ml-2 font-semibold text-lg tracking-tight">iStore</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8 text-xs font-medium text-gray-600">
            <a href="#store" className="hover:text-black transition-colors">Store</a>
            <a href="#mac" className="hover:text-black transition-colors">Mac</a>
            <a href="#ipad" className="hover:text-black transition-colors">iPad</a>
            <a href="#iphone" className="hover:text-black transition-colors">iPhone</a>
            <a href="#watch" className="hover:text-black transition-colors">Watch</a>
            <a href="#support" className="hover:text-black transition-colors">Support</a>
          </div>

          {/* Icons */}
          <div className="flex items-center space-x-6">
            <button 
              onClick={onOpenCart}
              className="relative p-1 hover:bg-gray-100 rounded-full transition-colors group"
            >
              <ShoppingBag className="h-5 w-5 text-gray-600 group-hover:text-black" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-black text-white text-[10px] font-bold h-4 w-4 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
            
            {/* Mobile Menu Button */}
            <button 
              className="md:hidden p-1"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden absolute w-full bg-white border-b border-gray-200">
          <div className="px-4 pt-2 pb-8 space-y-4 text-xl font-semibold text-gray-800">
             <a href="#store" className="block py-2 border-b border-gray-100">Store</a>
             <a href="#iphone" className="block py-2 border-b border-gray-100">iPhone</a>
             <a href="#support" className="block py-2">Support</a>
          </div>
        </div>
      )}
    </nav>
  );
};