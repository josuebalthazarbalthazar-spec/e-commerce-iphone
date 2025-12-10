import React from 'react';
import { Product } from '../types';
import { ChevronRight } from 'lucide-react';

interface ProductListProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
}

export const ProductList: React.FC<ProductListProps> = ({ products, onSelectProduct }) => {
  return (
    <section id="iphone" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-16 text-center tracking-tight">
          Which iPhone is right for you?
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <div 
              key={product.id} 
              className="group flex flex-col items-center text-center cursor-pointer"
              onClick={() => onSelectProduct(product)}
            >
              <div className="relative w-full aspect-[4/5] mb-8 overflow-hidden rounded-3xl bg-gray-50 group-hover:bg-gray-100 transition-colors duration-500">
                {product.isNew && (
                  <span className="absolute top-4 left-4 text-[10px] font-bold tracking-wide uppercase text-orange-600 bg-white px-2 py-1 rounded-md shadow-sm">
                    New
                  </span>
                )}
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover mix-blend-multiply group-hover:scale-105 transition-transform duration-700 ease-out p-8"
                />
              </div>

              <h3 className="text-2xl font-semibold text-gray-900 mb-2">{product.name}</h3>
              <p className="text-sm text-gray-600 mb-4 h-10">{product.tagline}</p>
              
              <div className="mt-auto space-y-4 w-full">
                <p className="text-base text-gray-900">From ${product.price}</p>
                <div className="flex justify-center gap-2 mb-4">
                    {product.colors.map((color, idx) => (
                        <div key={idx} className="w-3 h-3 rounded-full border border-gray-300" style={{ backgroundColor: color }}></div>
                    ))}
                </div>
                <button className="bg-blue-600 text-white px-6 py-2 rounded-full text-sm font-medium opacity-0 group-hover:opacity-100 transition-all transform translate-y-2 group-hover:translate-y-0">
                    Buy
                </button>
                <div className="text-blue-600 text-sm flex items-center justify-center hover:underline opacity-100 group-hover:opacity-0 transition-opacity absolute bottom-0 left-0 right-0 h-10">
                    Learn more <ChevronRight className="w-3 h-3 ml-1" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};