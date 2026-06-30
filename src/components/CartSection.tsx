import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingCart, Trash2, Plus, Minus, Tag, Truck, ShieldCheck, CreditCard, ArrowRight, X } from 'lucide-react';
import { CartItem, PromoCode, Order } from '../types';
import { PROMO_CODES } from '../data';

interface CartSectionProps {
  cart: CartItem[];
  onUpdateQty: (productId: number, newQty: number) => void;
  onRemoveItem: (productId: number) => void;
  onClearCart: () => void;
  onPlaceOrder: (clientInfo: {
    name: string;
    address: string;
    phone: string;
    email: string;
    deliverySpeed: 'standard' | 'express';
    note?: string;
  }, discount: number, codeUsed: string, shippingCost: number) => void;
  isMobileDrawer?: boolean;
  onCloseDrawer?: () => void;
}

export default function CartSection({
  cart,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  onPlaceOrder,
  isMobileDrawer = false,
  onCloseDrawer,
}: CartSectionProps) {
  // Promo code states
  const [promoInput, setPromoInput] = useState('');
  const [activePromo, setActivePromo] = useState<PromoCode | null>(null);
  const [promoError, setPromoError] = useState('');
  const [promoSuccess, setPromoSuccess] = useState('');

  // Checkout form states
  const [clientName, setClientName] = useState('');
  const [clientAddress, setClientAddress] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [deliverySpeed, setDeliverySpeed] = useState<'standard' | 'express'>('standard');
  const [clientNote, setClientNote] = useState('');

  // Calculate pricing
  const subtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  
  // Free shipping threshold: 50 €
  const freeShippingThreshold = 50;
  const rawShipping = subtotal >= freeShippingThreshold || subtotal === 0 ? 0 : 5.90;
  
  // Promo calculation
  let discount = 0;
  let codeUsed = '';
  
  if (activePromo) {
    if (activePromo.minSpend && subtotal < activePromo.minSpend) {
      // Deactivate promo if the subtotal drops below minimum spend
      setActivePromo(null);
      setPromoSuccess('');
      setPromoError(`Le code ${activePromo.code} nécessite un panier d'au moins ${activePromo.minSpend} €.`);
    } else {
      codeUsed = activePromo.code;
      if (activePromo.type === 'percent') {
        discount = subtotal * (activePromo.value / 100);
      } else if (activePromo.type === 'fixed') {
        discount = activePromo.value;
      }
    }
  }

  // Force free shipping if promo code GRATUIT is active
  const shippingCost = activePromo?.code === 'GRATUIT' ? 0 : (deliverySpeed === 'express' ? rawShipping + 4.99 : rawShipping);
  
  const grandTotal = Math.max(0, subtotal - discount + shippingCost);

  // Apply promo handler
  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    setPromoError('');
    setPromoSuccess('');

    const trimmedCode = promoInput.trim().toUpperCase();
    if (!trimmedCode) return;

    const promo = PROMO_CODES.find(p => p.code === trimmedCode);
    
    if (!promo) {
      setPromoError('Code promotionnel invalide.');
      return;
    }

    if (promo.minSpend && subtotal < promo.minSpend) {
      setPromoError(`Ce code nécessite un montant minimum de ${promo.minSpend.toFixed(2)} €.`);
      return;
    }

    setActivePromo(promo);
    setPromoSuccess(`Code ${promo.code} appliqué : ${promo.description}`);
    setPromoInput('');
  };

  const handleRemovePromo = () => {
    setActivePromo(null);
    setPromoSuccess('');
    setPromoError('');
  };

  // Submit checkout
  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) {
      setPromoError('Votre panier est vide !');
      return;
    }

    onPlaceOrder({
      name: clientName,
      address: clientAddress,
      phone: clientPhone,
      email: clientEmail || `${clientName.toLowerCase().replace(/\s+/g, '')}@example.com`,
      deliverySpeed,
      note: clientNote
    }, discount, codeUsed, shippingCost);

    // Reset form fields
    setClientName('');
    setClientAddress('');
    setClientPhone('');
    setClientEmail('');
    setClientNote('');
    setDeliverySpeed('standard');
    setActivePromo(null);
    setPromoSuccess('');
    setPromoError('');
    
    if (onCloseDrawer) {
      onCloseDrawer();
    }
  };

  const progressToFreeShipping = Math.min(100, (subtotal / freeShippingThreshold) * 100);
  const remainingForFreeShipping = freeShippingThreshold - subtotal;

  return (
    <div 
      className={`bg-white rounded-2xl ${isMobileDrawer ? '' : 'border border-slate-100 shadow-xl sticky top-24'} p-6 flex flex-col h-full`}
      id="cart-container-box"
    >
      {/* Header */}
      <div className="flex justify-between items-center pb-4 border-b border-slate-100 mb-5">
        <h3 className="font-serif text-xl font-bold flex items-center gap-2 text-slate-900">
          <ShoppingCart size={20} className="text-red-600" />
          <span>Votre Commande</span>
          <span className="bg-red-50 text-red-600 text-xs font-bold px-2.5 py-0.5 rounded-full ml-1">
            {cart.reduce((sum, item) => sum + item.quantity, 0)}
          </span>
        </h3>
        
        {isMobileDrawer && onCloseDrawer && (
          <button 
            onClick={onCloseDrawer}
            className="p-1.5 hover:bg-slate-50 text-slate-500 hover:text-slate-900 rounded-lg transition"
            id="close-cart-drawer-btn"
          >
            <X size={20} />
          </button>
        )}
      </div>

      {/* Cart Content (Scrollable) */}
      <div className="flex-1 overflow-y-auto max-h-[350px] pr-1 space-y-3.5 mb-5 custom-scrollbar">
        {cart.length === 0 ? (
          <div className="py-8 text-center" id="empty-cart-view">
            <div className="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-3">
              <ShoppingCart size={20} className="text-slate-300" />
            </div>
            <p className="text-slate-400 text-sm font-medium italic">Votre panier est encore vide.</p>
            <p className="text-slate-400 text-xs mt-1">Ajoutez des produits pour commencer votre voyage gustatif !</p>
          </div>
        ) : (
          <AnimatePresence initial={false}>
            {cart.map((item) => (
              <motion.div
                key={item.product.id}
                initial={{ opacity: 0, height: 0, marginBottom: 0 }}
                animate={{ opacity: 1, height: 'auto', marginBottom: 14 }}
                exit={{ opacity: 0, height: 0, marginBottom: 0 }}
                className="flex items-center gap-3 bg-slate-50 p-2.5 rounded-xl border border-slate-100 relative group overflow-hidden"
                id={`cart-item-${item.product.id}`}
              >
                {/* Thumbnail */}
                <img
                  src={item.product.img}
                  alt={item.product.name}
                  referrerPolicy="no-referrer"
                  className="w-12 h-12 rounded-lg object-cover bg-white border border-slate-100 shrink-0"
                />
                
                {/* Details */}
                <div className="flex-1 min-w-0">
                  <h5 className="font-semibold text-xs text-slate-800 truncate">{item.product.name}</h5>
                  <div className="flex justify-between items-center mt-1">
                    <span className="text-xs text-slate-400 font-mono">
                      {(item.product.price * item.quantity).toFixed(2)} €
                    </span>
                    
                    {/* Quantity Selector */}
                    <div className="flex items-center gap-1.5 bg-white border border-slate-200 rounded-lg p-0.5 shadow-2xs">
                      <button
                        onClick={() => onUpdateQty(item.product.id, item.quantity - 1)}
                        className="p-1 hover:bg-slate-50 text-slate-500 hover:text-slate-800 rounded-md transition"
                        aria-label="Diminuer quantité"
                        id={`minus-qty-${item.product.id}`}
                      >
                        <Minus size={10} />
                      </button>
                      <span className="text-xs font-bold text-slate-700 min-w-[14px] text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => onUpdateQty(item.product.id, item.quantity + 1)}
                        className="p-1 hover:bg-slate-50 text-slate-500 hover:text-slate-800 rounded-md transition"
                        aria-label="Augmenter quantité"
                        id={`plus-qty-${item.product.id}`}
                      >
                        <Plus size={10} />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Remove button */}
                <button
                  onClick={() => onRemoveItem(item.product.id)}
                  className="p-1.5 hover:bg-red-50 text-slate-300 hover:text-red-500 rounded-lg transition-colors absolute right-1 top-1 md:opacity-0 group-hover:opacity-100 duration-200"
                  aria-label="Retirer l'article"
                  id={`remove-item-${item.product.id}`}
                >
                  <Trash2 size={13} />
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
        )}
      </div>

      {cart.length > 0 && (
        <div className="border-t border-slate-100 pt-4 space-y-4">
          {/* Shipping Progress bar */}
          <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
            <div className="flex justify-between items-center text-xs mb-1.5">
              <span className="flex items-center gap-1 font-semibold text-slate-700">
                <Truck size={12} className="text-red-500" />
                <span>Livraison standard</span>
              </span>
              <span className="font-bold text-slate-800">
                {subtotal >= freeShippingThreshold ? (
                  <span className="text-green-600 font-bold uppercase text-[10px]">Gratuite ! 🎉</span>
                ) : (
                  <span>5,90 €</span>
                )}
              </span>
            </div>
            
            {subtotal < freeShippingThreshold ? (
              <div>
                <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-red-600 rounded-full transition-all duration-300"
                    style={{ width: `${progressToFreeShipping}%` }}
                  />
                </div>
                <p className="text-[10px] text-slate-500 mt-1.5 font-medium">
                  Plus que <span className="font-bold text-red-600">{remainingForFreeShipping.toFixed(2)} €</span> pour économiser la livraison !
                </p>
              </div>
            ) : (
              <p className="text-[10px] text-green-600 font-semibold mt-1">
                Félicitations ! Votre panier est éligible à la livraison gratuite.
              </p>
            )}
          </div>

          {/* Promo Code Input */}
          <form onSubmit={handleApplyPromo} className="flex gap-2">
            <div className="relative flex-1">
              <Tag size={12} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Code: HOLA10, ESPAGNE5..."
                value={promoInput}
                onChange={(e) => setPromoInput(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-8 pr-3 py-2 text-xs focus:outline-none focus:border-red-500 transition-colors uppercase font-medium placeholder-slate-400"
                id="promo-code-input"
              />
            </div>
            <button
              type="submit"
              className="bg-slate-900 hover:bg-slate-800 text-white font-bold px-4 py-2 rounded-xl text-xs transition-colors shrink-0"
              id="apply-promo-btn"
            >
              Appliquer
            </button>
          </form>

          {/* Promo feedbacks */}
          {promoError && <p className="text-[11px] text-red-600 font-semibold" id="promo-error">{promoError}</p>}
          {promoSuccess && (
            <div className="flex items-center justify-between bg-emerald-50 text-emerald-800 border border-emerald-100 p-2.5 rounded-xl text-[11px]" id="promo-success-box">
              <span className="font-semibold">{promoSuccess}</span>
              <button 
                type="button" 
                onClick={handleRemovePromo} 
                className="text-emerald-800 hover:text-emerald-950 p-0.5 rounded-md hover:bg-emerald-100/50"
                aria-label="Enlever le code promo"
                id="remove-promo-btn"
              >
                <X size={12} />
              </button>
            </div>
          )}

          {/* Breakdown Pricing */}
          <div className="space-y-2 text-xs font-medium text-slate-600 border-t border-slate-100 pt-3">
            <div className="flex justify-between">
              <span>Sous-total :</span>
              <span className="font-bold text-slate-800">{subtotal.toFixed(2)} €</span>
            </div>
            
            {discount > 0 && (
              <div className="flex justify-between text-emerald-600">
                <span>Réduction :</span>
                <span className="font-bold">-{discount.toFixed(2)} €</span>
              </div>
            )}
            
            <div className="flex justify-between">
              <span>Frais de livraison :</span>
              <span>{shippingCost === 0 ? 'Gratuit' : `${shippingCost.toFixed(2)} €`}</span>
            </div>

            <div className="flex justify-between text-slate-900 font-extrabold text-base pt-2 border-t border-dashed border-slate-200">
              <span>Total à régler :</span>
              <span className="text-red-600 font-serif font-black text-lg" id="final-price-total">
                {grandTotal.toFixed(2)} €
              </span>
            </div>
          </div>

          {/* Checkout delivery info form */}
          <form onSubmit={handleSubmitOrder} className="space-y-3.5 pt-3 border-t border-slate-100" id="order-form">
            <h4 className="font-serif text-sm font-bold text-slate-800 border-b border-slate-50 pb-1.5">
              Informations de Livraison
            </h4>
            
            <div>
              <label className="block text-[10px] font-extrabold uppercase text-slate-400 mb-1">Nom complet *</label>
              <input
                type="text"
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                required
                placeholder="Ex. Martine Dupont"
                className="w-full border border-slate-200 rounded-xl p-2.5 text-xs focus:outline-none focus:ring-1 focus:ring-red-500 focus:border-red-500 bg-slate-50/50"
                id="client-name"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[10px] font-extrabold uppercase text-slate-400 mb-1">Téléphone *</label>
                <input
                  type="tel"
                  value={clientPhone}
                  onChange={(e) => setClientPhone(e.target.value)}
                  required
                  placeholder="Ex. 06 12 34 56 78"
                  className="w-full border border-slate-200 rounded-xl p-2.5 text-xs focus:outline-none focus:ring-1 focus:ring-red-500 focus:border-red-500 bg-slate-50/50"
                  id="client-phone"
                />
              </div>
              <div>
                <label className="block text-[10px] font-extrabold uppercase text-slate-400 mb-1">E-mail (facultatif)</label>
                <input
                  type="email"
                  value={clientEmail}
                  onChange={(e) => setClientEmail(e.target.value)}
                  placeholder="Ex. martine@example.com"
                  className="w-full border border-slate-200 rounded-xl p-2.5 text-xs focus:outline-none focus:ring-1 focus:ring-red-500 focus:border-red-500 bg-slate-50/50"
                  id="client-email"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-extrabold uppercase text-slate-400 mb-1">Adresse complète de livraison *</label>
              <input
                type="text"
                value={clientAddress}
                onChange={(e) => setClientAddress(e.target.value)}
                required
                placeholder="Ex. 14 Rue d'Espagne, 75001 Paris"
                className="w-full border border-slate-200 rounded-xl p-2.5 text-xs focus:outline-none focus:ring-1 focus:ring-red-500 focus:border-red-500 bg-slate-50/50"
                id="client-address"
              />
            </div>

            {/* Delivery speed selector */}
            <div>
              <label className="block text-[10px] font-extrabold uppercase text-slate-400 mb-1.5">Mode de livraison</label>
              <div className="grid grid-cols-2 gap-2">
                <label className={`border rounded-xl p-2.5 flex flex-col justify-center cursor-pointer transition-all ${deliverySpeed === 'standard' ? 'border-red-500 bg-red-50/20' : 'border-slate-200 hover:bg-slate-50'}`}>
                  <input
                    type="radio"
                    name="deliverySpeed"
                    checked={deliverySpeed === 'standard'}
                    onChange={() => setDeliverySpeed('standard')}
                    className="sr-only"
                  />
                  <span className="text-[11px] font-bold text-slate-800">Standard</span>
                  <span className="text-[9px] text-slate-400 mt-0.5">3-5 jours • Gratuit &gt;50€</span>
                </label>
                <label className={`border rounded-xl p-2.5 flex flex-col justify-center cursor-pointer transition-all ${deliverySpeed === 'express' ? 'border-red-500 bg-red-50/20' : 'border-slate-200 hover:bg-slate-50'}`}>
                  <input
                    type="radio"
                    name="deliverySpeed"
                    checked={deliverySpeed === 'express'}
                    onChange={() => setDeliverySpeed('express')}
                    className="sr-only"
                  />
                  <span className="text-[11px] font-bold text-slate-800">Express (+4,99 €)</span>
                  <span className="text-[9px] text-slate-400 mt-0.5">24h de l'Espagne</span>
                </label>
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-extrabold uppercase text-slate-400 mb-1">Notes pour le livreur (digicode...)</label>
              <textarea
                value={clientNote}
                onChange={(e) => setClientNote(e.target.value)}
                placeholder="Ex. Entrée B, code 1234..."
                rows={2}
                className="w-full border border-slate-200 rounded-xl p-2.5 text-xs focus:outline-none focus:ring-1 focus:ring-red-500 focus:border-red-500 bg-slate-50/50 resize-none"
                id="client-note"
              />
            </div>

            {/* Security Guarantee Badge */}
            <div className="flex items-center gap-1.5 justify-center py-1 text-slate-400 text-[10px] font-semibold bg-slate-50 rounded-lg">
              <ShieldCheck size={12} className="text-green-500" />
              <span>Commande Directe d'Espagne & Sécurisée</span>
            </div>

            {/* Submit checkout button */}
            <motion.button
              type="submit"
              whileTap={{ scale: 0.98 }}
              className="w-full bg-red-600 hover:bg-red-700 active:bg-red-800 text-white font-extrabold py-3.5 rounded-xl transition-all shadow-lg shadow-red-600/15 hover:shadow-red-600/25 flex items-center justify-center gap-2 mt-4 text-xs tracking-wider uppercase"
              id="confirm-order-btn"
            >
              <CreditCard size={15} />
              <span>Confirmer la commande ({grandTotal.toFixed(2)} €)</span>
            </motion.button>
          </form>
        </div>
      )}
    </div>
  );
}
