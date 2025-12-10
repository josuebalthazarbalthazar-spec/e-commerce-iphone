import React from 'react';
import { CartItem } from '../types';
import { X, Trash2, ShoppingBag } from 'lucide-react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onRemoveItem: (id: string, color: string, storage: string) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({ isOpen, onClose, cartItems, onRemoveItem }) => {
  const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  return (
    <>
      {/* Overlay */}
      <div 
        className={`fixed inset-0 bg-black/30 backdrop-blur-sm z-[70] transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      />
      
      {/* Drawer */}
      <div className={`fixed inset-y-0 right-0 w-full max-w-md bg-white shadow-2xl z-[80] transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900">Shopping Bag ({cartItems.length})</h2>
            <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full text-gray-500">
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Items */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {cartItems.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                <ShoppingBag className="h-16 w-16 text-gray-300" />
                <p className="text-gray-500 text-lg">Your bag is empty.</p>
                <button onClick={onClose} className="text-blue-600 font-medium hover:underline">
                  Continue Shopping
                </button>
              </div>
            ) : (
              cartItems.map((item, index) => (
                <div key={`${item.id}-${item.selectedColor}-${item.selectedStorage}-${index}`} className="flex gap-4">
                  <div className="w-20 h-24 bg-gray-50 rounded-lg flex items-center justify-center flex-shrink-0">
                    <img src={item.image} alt={item.name} className="h-20 w-auto object-contain mix-blend-multiply" />
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-start">
                        <h3 className="font-medium text-gray-900">{item.name}</h3>
                        <p className="font-semibold text-gray-900">${item.price}</p>
                    </div>
                    <p className="text-sm text-gray-500 mt-1">{item.selectedStorage} | <span className="inline-block w-3 h-3 rounded-full border border-gray-200 align-middle ml-1" style={{ backgroundColor: item.selectedColor }}></span></p>
                    <div className="mt-4 flex justify-between items-center">
                        <div className="text-sm text-gray-500">Qty: {item.quantity}</div>
                        <button 
                            onClick={() => onRemoveItem(item.id, item.selectedColor, item.selectedStorage)}
                            className="text-red-500 hover:text-red-600 p-1 hover:bg-red-50 rounded"
                        >
                            <Trash2 className="h-4 w-4" />
                        </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer */}
          {cartItems.length > 0 && (
            <div className="px-6 py-6 border-t border-gray-100 bg-gray-50">
              <div className="flex justify-between mb-4">
                <span className="text-gray-600">Subtotal</span>
                <span className="font-bold text-gray-900 text-lg">${subtotal.toLocaleString()}</span>
              </div>
              <p className="text-xs text-gray-500 mb-6">Shipping and taxes calculated at checkout.</p>
              <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl font-medium shadow-lg shadow-blue-200 transition-all transform active:scale-[0.99]">
                Checkout
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
};