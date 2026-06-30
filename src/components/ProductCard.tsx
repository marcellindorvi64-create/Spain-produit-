import React from 'react';
import { motion } from 'motion/react';
import { Star, MapPin, ShoppingCart, Plus } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  key?: React.Key;
  product: Product;
  onAddToCart: (product: Product) => void;
  onSelectProduct: (product: Product) => void;
}

export default function ProductCard({ product, onAddToCart, onSelectProduct }: ProductCardProps) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.3 }}
      className="bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col h-full"
      id={`product-card-${product.id}`}
    >
      {/* Product Image container */}
      <div 
        className="relative overflow-hidden aspect-video cursor-pointer bg-slate-50"
        onClick={() => onSelectProduct(product)}
      >
        <img
          src={product.img}
          alt={product.name}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {/* Dark overlay on hover */}
        <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Category Badge */}
        <span className="absolute top-3 left-3 bg-red-600/90 backdrop-blur-xs text-white text-[11px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-full shadow-sm">
          {product.category === 'charcuterie' ? '🍖 Charcuterie' : 
           product.category === 'epicerie' ? '🍯 Épicerie Fine' : '🍬 Confiserie'}
        </span>

        {/* Origin Badge */}
        <span className="absolute bottom-3 left-3 bg-white/95 backdrop-blur-xs text-slate-800 text-[10px] font-semibold flex items-center gap-1 px-2.5 py-1 rounded-full shadow-xs">
          <MapPin size={10} className="text-red-500" />
          <span>{product.origin.split(',')[0]}</span>
        </span>
      </div>

      {/* Product Information */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Rating */}
          <div className="flex items-center gap-1 mb-2">
            <div className="flex items-center text-amber-500">
              <Star size={14} fill="currentColor" />
            </div>
            <span className="text-xs font-bold text-slate-700">{product.stars}</span>
            <span className="text-xs text-slate-400">({product.reviewCount} avis)</span>
          </div>

          <h4 
            className="font-serif text-lg font-bold text-slate-900 group-hover:text-red-600 transition-colors duration-200 cursor-pointer line-clamp-1"
            onClick={() => onSelectProduct(product)}
          >
            {product.name}
          </h4>
          
          <p className="text-slate-500 text-sm mt-1.5 line-clamp-2 leading-relaxed font-sans">
            {product.desc}
          </p>

          <div className="mt-2 text-xs text-slate-400 font-mono">
            Format: {product.weight}
          </div>
        </div>

        {/* Action Section */}
        <div className="flex justify-between items-center mt-5 pt-4 border-t border-slate-50">
          <div className="flex flex-col">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Prix</span>
            <span className="text-xl font-extrabold text-slate-900">
              {product.price.toFixed(2)} <span className="text-sm font-semibold text-red-600">€</span>
            </span>
          </div>
          
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => onAddToCart(product)}
            className="bg-red-600 hover:bg-red-700 active:bg-red-800 text-white font-bold py-2.5 px-4 rounded-xl flex items-center gap-2 transition-all shadow-md shadow-red-600/10 hover:shadow-red-600/20"
            id={`add-btn-${product.id}`}
          >
            <Plus size={16} />
            <span className="text-xs tracking-wide">Ajouter</span>
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
