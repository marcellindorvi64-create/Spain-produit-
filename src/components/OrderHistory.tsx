import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Package, MapPin, CheckCircle, ChevronDown, ChevronUp, RefreshCw, Truck, Inbox } from 'lucide-react';
import { Order } from '../types';

interface OrderHistoryProps {
  orders: Order[];
  onRefreshStatuses: () => void;
}

export default function OrderHistory({ orders, onRefreshStatuses }: OrderHistoryProps) {
  const [expandedOrder, setExpandedOrder] = useState<string | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const toggleExpand = (orderId: string) => {
    setExpandedOrder(expandedOrder === orderId ? null : orderId);
  };

  const handleManualRefresh = () => {
    setIsRefreshing(true);
    onRefreshStatuses();
    setTimeout(() => {
      setIsRefreshing(false);
    }, 800);
  };

  // Get status details
  const getStatusConfig = (status: Order['status']) => {
    switch (status) {
      case 'pending':
        return {
          label: 'Validée',
          color: 'bg-amber-100 text-amber-800 border-amber-200',
          percent: 25,
          step: 1
        };
      case 'preparing':
        return {
          label: 'En préparation en Espagne 🇪🇸',
          color: 'bg-blue-100 text-blue-800 border-blue-200',
          percent: 50,
          step: 2
        };
      case 'shipped':
        return {
          label: 'Expédiée de Madrid ✈️',
          color: 'bg-purple-100 text-purple-800 border-purple-200',
          percent: 75,
          step: 3
        };
      case 'delivered':
        return {
          label: 'Livrée ! 📦',
          color: 'bg-emerald-100 text-emerald-800 border-emerald-200',
          percent: 100,
          step: 4
        };
      default:
        return { label: 'Inconnu', color: 'bg-slate-100 text-slate-800 border-slate-200', percent: 0, step: 0 };
    }
  };

  return (
    <div className="max-w-3xl mx-auto py-4" id="order-history-root">
      {/* Title & Refresh control */}
      <div className="flex justify-between items-center mb-6 border-b border-slate-100 pb-4">
        <div>
          <h3 className="font-serif text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            <Package size={22} className="text-red-600" />
            <span>Historique de vos commandes</span>
          </h3>
          <p className="text-slate-500 text-xs mt-1">Suivez en temps réel l'expédition de vos colis gourmands depuis l'Espagne.</p>
        </div>
        
        {orders.length > 0 && (
          <button
            onClick={handleManualRefresh}
            disabled={isRefreshing}
            className="flex items-center gap-1.5 bg-slate-50 border border-slate-200 hover:border-slate-300 text-slate-700 font-bold py-2 px-3.5 rounded-xl text-xs transition duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-wait"
            id="refresh-orders-btn"
          >
            <RefreshCw size={13} className={`${isRefreshing ? 'animate-spin' : ''}`} />
            <span>Actualiser</span>
          </button>
        )}
      </div>

      {orders.length === 0 ? (
        <div className="text-center py-16 bg-white border border-slate-100 rounded-3xl p-8 shadow-sm" id="empty-orders-view">
          <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
            <Inbox size={26} className="text-slate-300" />
          </div>
          <h4 className="font-serif text-lg font-bold text-slate-800">Aucune commande enregistrée</h4>
          <p className="text-slate-500 text-sm max-w-sm mx-auto mt-2 leading-relaxed">
            Vos commandes espagnoles s'afficheront ici. Remplissez votre panier et validez la livraison pour lancer le suivi !
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          <AnimatePresence>
            {orders.map((order) => {
              const statusConf = getStatusConfig(order.status);
              const isExpanded = expandedOrder === order.id;

              return (
                <motion.div
                  key={order.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-200"
                  id={`order-card-${order.id}`}
                >
                  {/* Order Summary Header */}
                  <div 
                    onClick={() => toggleExpand(order.id)}
                    className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 cursor-pointer hover:bg-slate-50/50 transition-colors"
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-bold text-slate-900 text-sm md:text-base">
                          {order.id}
                        </span>
                        <span className={`text-[10px] md:text-xs font-extrabold tracking-wide uppercase px-2.5 py-0.5 rounded-full border ${statusConf.color}`}>
                          {statusConf.label}
                        </span>
                      </div>
                      
                      <div className="flex flex-wrap items-center gap-y-1 gap-x-3 text-xs text-slate-400 font-medium">
                        <span className="flex items-center gap-1">
                          <Calendar size={12} />
                          {order.date}
                        </span>
                        <span>•</span>
                        <span>{order.items.reduce((sum, i) => sum + i.quantity, 0)} {order.items.reduce((sum, i) => sum + i.quantity, 0) > 1 ? 'produits' : 'produit'}</span>
                        <span>•</span>
                        <span className="font-bold text-slate-600">Total : {order.total.toFixed(2)} €</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between md:justify-end gap-3 border-t md:border-none pt-3 md:pt-0">
                      <span className="text-xs text-red-600 font-bold bg-red-50 py-1.5 px-3 rounded-lg md:hidden">
                        Voir détails
                      </span>
                      <div className="text-slate-400">
                        {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                      </div>
                    </div>
                  </div>

                  {/* Progress Line */}
                  <div className="px-5 pb-5">
                    <div className="relative w-full h-1 bg-slate-100 rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full transition-all duration-500 ${
                          order.status === 'delivered' ? 'bg-emerald-500' : 
                          order.status === 'shipped' ? 'bg-purple-500' : 
                          order.status === 'preparing' ? 'bg-blue-500' : 'bg-amber-500'
                        }`}
                        style={{ width: `${statusConf.percent}%` }}
                      />
                    </div>
                  </div>

                  {/* Collapsible Details Panel */}
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="border-t border-slate-100 bg-slate-50/40"
                    >
                      <div className="p-5 md:p-6 space-y-6">
                        {/* 1. Interactive Tracking Timeline */}
                        <div>
                          <h5 className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 mb-4 flex items-center gap-1">
                            <Truck size={13} className="text-red-500" />
                            <span>Suivi d'expédition Espagne ➡️ Chez vous</span>
                          </h5>
                          
                          <div className="grid grid-cols-4 relative text-center text-[10px] md:text-xs">
                            {/* Step 1: Pending */}
                            <div className="flex flex-col items-center">
                              <div className={`w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs mb-1.5 z-10 ${
                                statusConf.step >= 1 ? 'bg-red-600 text-white shadow-sm' : 'bg-slate-200 text-slate-500'
                              }`}>
                                1
                              </div>
                              <span className={`font-semibold ${statusConf.step >= 1 ? 'text-slate-900 font-bold' : 'text-slate-400'}`}>Commande reçue</span>
                            </div>

                            {/* Step 2: Preparing */}
                            <div className="flex flex-col items-center">
                              <div className={`w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs mb-1.5 z-10 ${
                                statusConf.step >= 2 ? 'bg-red-600 text-white shadow-sm' : 'bg-slate-200 text-slate-500'
                              }`}>
                                2
                              </div>
                              <span className={`font-semibold ${statusConf.step >= 2 ? 'text-slate-900 font-bold' : 'text-slate-400'}`}>Préparation (Andalousie)</span>
                            </div>

                            {/* Step 3: Shipped */}
                            <div className="flex flex-col items-center">
                              <div className={`w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs mb-1.5 z-10 ${
                                statusConf.step >= 3 ? 'bg-red-600 text-white shadow-sm' : 'bg-slate-200 text-slate-500'
                              }`}>
                                3
                              </div>
                              <span className={`font-semibold ${statusConf.step >= 3 ? 'text-slate-900 font-bold' : 'text-slate-400'}`}>Transit international</span>
                            </div>

                            {/* Step 4: Delivered */}
                            <div className="flex flex-col items-center">
                              <div className={`w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs mb-1.5 z-10 ${
                                statusConf.step >= 4 ? 'bg-emerald-500 text-white shadow-sm' : 'bg-slate-200 text-slate-500'
                              }`}>
                                ✓
                              </div>
                              <span className={`font-semibold ${statusConf.step >= 4 ? 'text-emerald-700 font-bold' : 'text-slate-400'}`}>Livré</span>
                            </div>
                          </div>
                        </div>

                        {/* 2. Order items purchased */}
                        <div className="border-t border-slate-100 pt-5">
                          <h5 className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 mb-3">Articles commandés</h5>
                          <div className="space-y-2.5">
                            {order.items.map((item) => (
                              <div key={item.product.id} className="flex justify-between items-center bg-white border border-slate-100 p-3 rounded-xl shadow-2xs">
                                <div className="flex items-center gap-3">
                                  <img
                                    src={item.product.img}
                                    alt={item.product.name}
                                    className="w-10 h-10 object-cover rounded-lg border border-slate-100 bg-slate-50 shrink-0"
                                  />
                                  <div>
                                    <p className="font-semibold text-xs text-slate-800">{item.product.name}</p>
                                    <p className="text-[10px] text-slate-400 font-mono mt-0.5">Format: {item.product.weight}</p>
                                  </div>
                                </div>
                                <div className="text-right text-xs">
                                  <span className="font-medium text-slate-500">{item.product.price.toFixed(2)} € x {item.quantity}</span>
                                  <p className="font-bold text-slate-800 mt-0.5">{(item.product.price * item.quantity).toFixed(2)} €</p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* 3. Delivery destination & Invoice pricing */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 border-t border-slate-100 pt-5">
                          {/* Shipping Destination details */}
                          <div className="space-y-2 text-xs text-slate-600 bg-white p-4 rounded-xl border border-slate-100 shadow-2xs">
                            <h6 className="font-bold text-slate-800 flex items-center gap-1 mb-1.5">
                              <MapPin size={13} className="text-red-500" />
                              Destinataire de livraison
                            </h6>
                            <p className="font-semibold text-slate-800">{order.client.name}</p>
                            <p><span className="text-slate-400">Adresse :</span> {order.client.address}</p>
                            <p><span className="text-slate-400">Téléphone :</span> {order.client.phone}</p>
                            <p><span className="text-slate-400">E-mail :</span> {order.client.email}</p>
                            <p><span className="text-slate-400">Expédition :</span> <span className="font-bold uppercase text-[10px] bg-red-50 text-red-700 border border-red-100 px-2 py-0.5 rounded-md">{order.client.deliverySpeed}</span></p>
                            {order.client.note && (
                              <p className="italic bg-slate-50 p-2 rounded-lg border border-slate-100 text-[11px] mt-2">
                                <span className="font-bold not-italic text-slate-500 text-[10px] uppercase block mb-0.5">Note livreur :</span>
                                "{order.client.note}"
                              </p>
                            )}
                          </div>

                          {/* Order Receipt breakdown */}
                          <div className="space-y-2 text-xs text-slate-600 bg-white p-4 rounded-xl border border-slate-100 shadow-2xs flex flex-col justify-between">
                            <div>
                              <h6 className="font-bold text-slate-800 flex items-center gap-1 mb-2.5">
                                <CheckCircle size={13} className="text-red-500" />
                                Détails de facturation
                              </h6>
                              <div className="space-y-1.5 font-medium">
                                <div className="flex justify-between">
                                  <span>Sous-total :</span>
                                  <span className="font-bold text-slate-800">{order.subtotal.toFixed(2)} €</span>
                                </div>
                                {order.discount > 0 && (
                                  <div className="flex justify-between text-emerald-600">
                                    <span>Remise appliquée :</span>
                                    <span className="font-bold">-{order.discount.toFixed(2)} €</span>
                                  </div>
                                )}
                                <div className="flex justify-between">
                                  <span>Frais d'envoi :</span>
                                  <span>{order.shipping === 0 ? 'Gratuit' : `${order.shipping.toFixed(2)} €`}</span>
                                </div>
                              </div>
                            </div>

                            <div className="border-t border-slate-100 pt-3 flex justify-between items-center font-bold text-slate-900 text-sm mt-3">
                              <span>Montant total payé :</span>
                              <span className="text-red-600 font-serif font-black text-base">{order.total.toFixed(2)} €</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
