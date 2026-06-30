import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, MapPin, Scale, Heart, Sparkles, ShoppingBag, Flame } from 'lucide-react';
import { Product } from '../types';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product) => void;
}

export default function ProductDetailModal({ product, onClose, onAddToCart }: ProductDetailModalProps) {
  if (!product) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4" id="detail-modal-root">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
        />

        {/* Modal content box */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 350 }}
          className="relative bg-white w-full max-w-4xl rounded-3xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col md:flex-row z-10"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 bg-white/90 hover:bg-white text-slate-700 hover:text-slate-900 rounded-full p-2 shadow-md transition-all duration-200 z-20 hover:scale-110 active:scale-95"
            aria-label="Fermer"
            id="close-modal-btn"
          >
            <X size={18} />
          </button>

          {/* Left Column: Image & Badges */}
          <div className="md:w-1/2 relative bg-slate-50 min-h-[250px] md:min-h-0">
            <img
              src={product.img}
              alt={product.name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover absolute inset-0"
            />
            {/* Soft dark gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:to-black/10" />
            
            {/* Origin banner on bottom of mobile image */}
            <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-xs p-3.5 rounded-2xl shadow-lg border border-slate-100 md:hidden">
              <div className="flex items-center gap-2 text-slate-800 text-xs font-bold">
                <MapPin size={14} className="text-red-500 shrink-0" />
                <span>{product.origin}</span>
              </div>
            </div>
          </div>

          {/* Right Column: Detailed content (Scrollable) */}
          <div className="md:w-1/2 p-6 md:p-8 overflow-y-auto max-h-[50vh] md:max-h-[90vh] flex flex-col justify-between">
            <div>
              {/* Category & Badge */}
              <div className="flex items-center gap-2 mb-3">
                <span className="bg-amber-100 text-amber-800 text-[10px] font-extrabold tracking-widest uppercase px-2 py-0.5 rounded-md">
                  {product.category === 'charcuterie' ? '🍖 Charcuterie d\'Exception' : 
                   product.category === 'epicerie' ? '🍯 Épicerie Gourmet' : '🍬 Douceur Traditionnelle'}
                </span>
                <span className="text-slate-300">•</span>
                <div className="flex items-center gap-1 text-slate-700 font-bold text-xs">
                  <span className="text-amber-500">★</span>
                  <span>{product.stars} ({product.reviewCount} avis)</span>
                </div>
              </div>

              {/* Title */}
              <h3 className="font-serif text-2xl md:text-3xl font-black text-slate-900 tracking-tight leading-tight mb-3">
                {product.name}
              </h3>

              {/* Weight / Format Pill */}
              <div className="flex gap-2 items-center text-slate-500 text-xs mb-5 font-medium">
                <span className="flex items-center gap-1 bg-slate-50 border border-slate-100 py-1 px-2.5 rounded-lg">
                  <Scale size={12} className="text-slate-400" />
                  Format : {product.weight}
                </span>
                <span className="flex items-center gap-1 bg-slate-50 border border-slate-100 py-1 px-2.5 rounded-lg">
                  <MapPin size={12} className="text-slate-400" />
                  {product.origin.split(',')[0]}
                </span>
              </div>

              {/* Story Description */}
              <p className="text-slate-600 text-sm leading-relaxed mb-6">
                {product.longDesc || product.desc}
              </p>

              {/* Pairings (Accords Mets & Vins) */}
              <div className="mb-6 bg-amber-50/50 rounded-2xl p-4 border border-amber-100/60">
                <h5 className="text-xs font-bold uppercase tracking-wider text-amber-900 mb-2.5 flex items-center gap-1.5">
                  <Sparkles size={13} className="text-amber-600" />
                  Suggestions d'Accords Gourmands
                </h5>
                <ul className="space-y-1.5">
                  {product.pairings.map((pairing, idx) => (
                    <li key={idx} className="text-xs text-amber-950 font-medium flex items-start gap-1.5">
                      <span className="text-amber-500 mt-0.5">•</span>
                      <span>{pairing}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Nutrition Facts */}
              <div className="mb-6">
                <h5 className="text-xs font-bold uppercase tracking-wider text-slate-800 mb-3 flex items-center gap-1.5">
                  <Flame size={13} className="text-red-500" />
                  Valeurs Nutritionnelles Moyennes
                </h5>
                <div className="grid grid-cols-4 gap-2 bg-slate-50 border border-slate-100 p-3 rounded-2xl text-center text-xs">
                  <div>
                    <div className="text-[10px] text-slate-400 uppercase font-bold tracking-wider mb-0.5">Énergie</div>
                    <div className="font-bold text-slate-800 break-words">{product.nutrition.energy.split('/')[0].trim()}</div>
                  </div>
                  <div>
                    <div className="text-[10px] text-slate-400 uppercase font-bold tracking-wider mb-0.5">Lipides</div>
                    <div className="font-bold text-slate-800">{product.nutrition.fat || "0g"}</div>
                  </div>
                  <div>
                    <div className="text-[10px] text-slate-400 uppercase font-bold tracking-wider mb-0.5">Glucides</div>
                    <div className="font-bold text-slate-800">{product.nutrition.carbs || "0g"}</div>
                  </div>
                  <div>
                    <div className="text-[10px] text-slate-400 uppercase font-bold tracking-wider mb-0.5">Protéines</div>
                    <div className="font-bold text-slate-800">{product.nutrition.protein || "0g"}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Price & Add To Cart Button */}
            <div className="border-t border-slate-100 pt-5 mt-4 flex items-center justify-between gap-4">
              <div className="flex flex-col">
                <span className="text-slate-400 text-[10px] uppercase font-bold tracking-wider">Prix Unitaire</span>
                <span className="text-2xl md:text-3xl font-black text-slate-900">
                  {product.price.toFixed(2)} <span className="text-lg font-bold text-red-600">€</span>
                </span>
              </div>

              <button
                onClick={() => {
                  onAddToCart(product);
                  onClose();
                }}
                className="flex-1 bg-red-600 hover:bg-red-700 active:bg-red-800 text-white font-bold py-3.5 px-6 rounded-2xl flex items-center justify-center gap-2 transition-all duration-200 shadow-lg shadow-red-600/20 text-sm tracking-wide"
                id="modal-add-to-cart-btn"
              >
                <ShoppingBag size={16} />
                <span>Ajouter au Panier</span>
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
