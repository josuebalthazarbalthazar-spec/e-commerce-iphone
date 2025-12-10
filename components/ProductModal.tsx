import React, { useState } from 'react';
import { Product, CartItem } from '../types';
import { X, Check } from 'lucide-react';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (item: CartItem) => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({ product, onClose, onAddToCart }) => {
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [selectedStorage, setSelectedStorage] = useState<string>('');

  React.useEffect(() => {
    if (product) {
      setSelectedColor(product.colors[0]);
      setSelectedStorage(product.storage[0]);
    }
  }, [product]);

  if (!product) return null;

  const handleAddToCart = () => {
    onAddToCart({
      ...product,
      selectedColor,
      selectedStorage,
      quantity: 1
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[60] overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
      {/* Backdrop */}
      <div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
        <div 
            className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity backdrop-blur-sm" 
            aria-hidden="true"
            onClick={onClose}
        ></div>

        <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>

        <div className="inline-block align-bottom bg-white rounded-3xl text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-4xl sm:w-full">
          <div className="absolute top-4 right-4 z-10">
            <button
              onClick={onClose}
              className="bg-gray-100 rounded-full p-2 hover:bg-gray-200 transition-colors"
            >
              <X className="h-5 w-5 text-gray-500" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2">
            {/* Image Side */}
            <div className="bg-gray-50 p-8 flex items-center justify-center">
              <img 
                src={product.image} 
                alt={product.name} 
                className="max-h-[500px] object-contain mix-blend-multiply"
              />
            </div>

            {/* Content Side */}
            <div className="p-8 md:p-12 flex flex-col h-full">
              <div className="mb-auto">
                {product.isNew && (
                  <span className="text-orange-600 text-xs font-bold uppercase tracking-wide mb-2 block">New</span>
                )}
                <h2 className="text-3xl font-bold text-gray-900 mb-2">{product.name}</h2>
                <p className="text-gray-500 text-lg mb-6">{product.tagline}</p>
                
                <p className="text-gray-700 leading-relaxed mb-8">
                  {product.description}
                </p>

                <div className="mb-8">
                    <h3 className="text-sm font-semibold text-gray-900 mb-3">Finish</h3>
                    <div className="flex space-x-3">
                        {product.colors.map((color) => (
                            <button
                                key={color}
                                onClick={() => setSelectedColor(color)}
                                className={`w-8 h-8 rounded-full border-2 focus:outline-none transition-all ${selectedColor === color ? 'border-blue-600 scale-110 shadow-md' : 'border-gray-200 hover:border-gray-400'}`}
                                style={{ backgroundColor: color }}
                                aria-label={`Select color ${color}`}
                            />
                        ))}
                    </div>
                </div>

                <div className="mb-8">
                    <h3 className="text-sm font-semibold text-gray-900 mb-3">Storage</h3>
                    <div className="grid grid-cols-2 gap-3">
                        {product.storage.map((storage) => (
                            <button
                                key={storage}
                                onClick={() => setSelectedStorage(storage)}
                                className={`py-3 px-4 rounded-lg border text-sm font-medium transition-all ${
                                    selectedStorage === storage 
                                    ? 'border-blue-600 ring-1 ring-blue-600 text-blue-600 bg-blue-50' 
                                    : 'border-gray-200 text-gray-700 hover:border-gray-400'
                                }`}
                            >
                                {storage}
                            </button>
                        ))}
                    </div>
                </div>
                
                <ul className="space-y-2 mb-8 bg-gray-50 p-4 rounded-xl">
                    {product.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center text-sm text-gray-600">
                            <Check className="w-4 h-4 text-green-500 mr-2" />
                            {feature}
                        </li>
                    ))}
                </ul>
              </div>

              <div className="mt-4 pt-6 border-t border-gray-100 flex items-center justify-between">
                <div>
                    <span className="text-sm text-gray-500 block">Total</span>
                    <span className="text-2xl font-bold text-gray-900">${product.price}</span>
                </div>
                <button
                    onClick={handleAddToCart}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-full font-medium transition-colors shadow-lg shadow-blue-200"
                >
                    Add to Bag
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};