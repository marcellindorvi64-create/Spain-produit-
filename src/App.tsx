import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShoppingBag, Search, Sparkles, Award, Truck, Store, 
  History, Clock, CheckCircle2, SlidersHorizontal, ArrowUpRight, ChevronRight
} from 'lucide-react';

import { Product, CartItem, Order, PromoCode } from './types';
import { PRODUCTS } from './data';

import ProductCard from './components/ProductCard';
import ProductDetailModal from './components/ProductDetailModal';
import CartSection from './components/CartSection';
import OrderHistory from './components/OrderHistory';
import NotificationToast, { ToastMessage } from './components/NotificationToast';

export default function App() {
  // Navigation & tabs
  const [activeTab, setActiveTab] = useState<'shop' | 'orders'>('shop');
  const [isCartOpen, setIsCartOpen] = useState(false); // Mobile cart drawer state

  // Core shop state
  const [products, setProducts] = useState<Product[]>(PRODUCTS);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Filter & Search states
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('default');

  // Success splash state
  const [lastPlacedOrder, setLastPlacedOrder] = useState<Order | null>(null);

  // Toast notification state
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // 1. Initial Load: Retrieve Cart & Orders from localStorage
  useEffect(() => {
    const savedCart = localStorage.getItem('sabor_cart');
    if (savedCart) {
      try {
        setCart(JSON.parse(savedCart));
      } catch (e) {
        console.error(e);
      }
    }

    const savedOrders = localStorage.getItem('sabor_orders');
    if (savedOrders) {
      try {
        setOrders(JSON.parse(savedOrders));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  // 2. Persist Cart & Orders
  const saveCartToStorage = (newCart: CartItem[]) => {
    localStorage.setItem('sabor_cart', JSON.stringify(newCart));
  };

  const saveOrdersToStorage = (newOrders: Order[]) => {
    localStorage.setItem('sabor_orders', JSON.stringify(newOrders));
  };

  // 3. Live Shipping Tracker Simulator
  // Checks for active non-delivered orders and periodically advances them
  useEffect(() => {
    const interval = setInterval(() => {
      let changed = false;
      const updatedOrders = orders.map((order) => {
        if (order.status === 'delivered') return order;

        let nextStatus: Order['status'] = order.status;
        let message = '';

        if (order.status === 'pending') {
          nextStatus = 'preparing';
          message = `Votre commande ${order.id} est maintenant en préparation en Espagne ! 🍖`;
        } else if (order.status === 'preparing') {
          nextStatus = 'shipped';
          message = `Votre commande ${order.id} a été expédiée de Madrid ! ✈️`;
        } else if (order.status === 'shipped') {
          nextStatus = 'delivered';
          message = `Votre colis ${order.id} a été livré à votre domicile ! Bon appétit ! 🇪🇸🎉`;
        }

        if (nextStatus !== order.status) {
          changed = true;
          // Add notification toast
          addToast(message, nextStatus === 'delivered' ? 'success' : 'promo');
          return { ...order, status: nextStatus };
        }
        return order;
      });

      if (changed) {
        setOrders(updatedOrders);
        saveOrdersToStorage(updatedOrders);
      }
    }, 20000); // Check and advance status every 20 seconds for exciting live interaction

    return () => clearInterval(interval);
  }, [orders]);

  // Toast Helper
  const addToast = (text: string, type: ToastMessage['type'] = 'success') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, text, type }]);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Cart operations
  const handleAddToCart = (product: Product) => {
    const existingIndex = cart.findIndex((item) => item.product.id === product.id);
    let newCart = [...cart];

    if (existingIndex > -1) {
      newCart[existingIndex].quantity += 1;
    } else {
      newCart.push({ product, quantity: 1 });
    }

    setCart(newCart);
    saveCartToStorage(newCart);
    addToast(`${product.name} ajouté au panier ! 🛒`);
  };

  const handleUpdateQty = (productId: number, newQty: number) => {
    let newCart = [...cart];
    const index = newCart.findIndex((item) => item.product.id === productId);

    if (index > -1) {
      if (newQty <= 0) {
        const item = newCart[index];
        newCart = newCart.filter((item) => item.product.id !== productId);
        addToast(`${item.product.name} retiré du panier.`);
      } else {
        newCart[index].quantity = newQty;
      }
      setCart(newCart);
      saveCartToStorage(newCart);
    }
  };

  const handleRemoveItem = (productId: number) => {
    const itemToRemove = cart.find(i => i.product.id === productId);
    const newCart = cart.filter((item) => item.product.id !== productId);
    setCart(newCart);
    saveCartToStorage(newCart);
    if (itemToRemove) {
      addToast(`${itemToRemove.product.name} retiré.`);
    }
  };

  const handleClearCart = () => {
    setCart([]);
    saveCartToStorage([]);
  };

  // Checkout submit handler
  const handlePlaceOrder = (
    clientInfo: {
      name: string;
      address: string;
      phone: string;
      email: string;
      deliverySpeed: 'standard' | 'express';
      note?: string;
    },
    discount: number,
    codeUsed: string,
    shippingCost: number
  ) => {
    const subtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
    const total = subtotal - discount + shippingCost;
    const orderId = `#ESP-${Math.floor(100000 + Math.random() * 900000)}`;

    const estDeliveryDate = new Date();
    estDeliveryDate.setDate(estDeliveryDate.getDate() + (clientInfo.deliverySpeed === 'express' ? 1 : 4));

    const newOrder: Order = {
      id: orderId,
      date: new Date().toLocaleDateString('fr-FR', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
      items: [...cart],
      subtotal,
      discount,
      shipping: shippingCost,
      total,
      client: clientInfo,
      status: 'pending',
      estimatedDelivery: estDeliveryDate.toLocaleDateString('fr-FR', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      }),
    };

    const newOrdersList = [newOrder, ...orders];
    setOrders(newOrdersList);
    saveOrdersToStorage(newOrdersList);

    // Clear cart
    setCart([]);
    saveCartToStorage([]);

    // Open Success Splash
    setLastPlacedOrder(newOrder);
  };

  // Status simulation manually trigger
  const handleRefreshStatuses = () => {
    // Simulates an update instantly for the current session
    let updated = false;
    const refreshed = orders.map(order => {
      if (order.status === 'pending') {
        updated = true;
        return { ...order, status: 'preparing' as const };
      }
      if (order.status === 'preparing') {
        updated = true;
        return { ...order, status: 'shipped' as const };
      }
      if (order.status === 'shipped') {
        updated = true;
        return { ...order, status: 'delivered' as const };
      }
      return order;
    });

    if (updated) {
      setOrders(refreshed);
      saveOrdersToStorage(refreshed);
      addToast("Le statut de vos colis a été mis à jour !", "success");
    } else {
      addToast("Pas de changement de transit pour le moment. Repassez dans quelques minutes !", "promo");
    }
  };

  // Filter products list based on search and selected category
  const filteredProducts = PRODUCTS.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          product.desc.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          product.origin.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  }).sort((a, b) => {
    if (sortBy === 'price-asc') return a.price - b.price;
    if (sortBy === 'price-desc') return b.price - a.price;
    if (sortBy === 'popularity') return b.reviewCount - a.reviewCount;
    return 0; // default
  });

  return (
    <div className="min-h-screen bg-[#FCFBFA] text-slate-800 font-sans antialiased selection:bg-red-200 selection:text-red-900">
      
      {/* 1. Header announcement alert */}
      <div className="bg-red-600 text-yellow-100 py-2.5 px-4 text-center text-xs font-extrabold tracking-wide uppercase shadow-inner relative z-10">
        <span className="inline-flex items-center gap-1.5">
          <Truck size={13} className="animate-bounce" />
          <span>🚀 Livraison standard offerte depuis l'Espagne dès 50 € d'achat !</span>
        </span>
      </div>

      {/* 2. Primary Sticky Header Navbar */}
      <header className="bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-xs sticky top-0 z-40 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          
          {/* Logo Brand */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => { setActiveTab('shop'); }}>
            <span className="text-3xl filter drop-shadow-sm select-none" role="img" aria-label="Espagne">🇪🇸</span>
            <div className="flex flex-col">
              <h1 className="font-serif text-xl sm:text-2xl font-black text-slate-900 tracking-tight flex items-center gap-1.5">
                <span>Sabor de España</span>
              </h1>
              <span className="text-[10px] font-bold text-red-600 uppercase tracking-widest -mt-0.5">L'Épicerie Fine Ibérique</span>
            </div>
          </div>

          {/* Navigation controls */}
          <div className="flex items-center gap-2 sm:gap-4">
            
            <button 
              onClick={() => setActiveTab('shop')}
              className={`flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all ${
                activeTab === 'shop' 
                  ? 'bg-slate-900 text-white shadow-md' 
                  : 'bg-transparent text-slate-600 hover:bg-slate-50'
              }`}
              id="nav-shop-btn"
            >
              <Store size={14} />
              <span className="hidden sm:inline">Boutique</span>
            </button>

            <button 
              onClick={() => setActiveTab('orders')}
              className={`flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all relative ${
                activeTab === 'orders' 
                  ? 'bg-slate-900 text-white shadow-md' 
                  : 'bg-transparent text-slate-600 hover:bg-slate-50'
              }`}
              id="nav-orders-btn"
            >
              <History size={14} />
              <span className="hidden sm:inline">Suivi Colis</span>
              {orders.filter(o => o.status !== 'delivered').length > 0 && (
                <span className="absolute -top-1.5 -right-1 bg-red-600 text-white text-[9px] font-black w-4.5 h-4.5 rounded-full flex items-center justify-center animate-pulse">
                  {orders.filter(o => o.status !== 'delivered').length}
                </span>
              )}
            </button>

            {/* Mobile / Global Cart Button */}
            <button 
              onClick={() => setIsCartOpen(true)}
              className="bg-yellow-500 hover:bg-yellow-400 active:bg-yellow-600 text-amber-950 font-black py-2.5 px-4 rounded-full flex items-center gap-2 transition-all shadow-md shadow-yellow-500/10 cursor-pointer text-xs"
              id="header-cart-btn"
            >
              <span className="text-sm">🛒</span>
              <span>Panier</span>
              <span className="bg-amber-950 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                {cart.reduce((sum, item) => sum + item.quantity, 0)}
              </span>
            </button>

          </div>
        </div>
      </header>

      {/* 3. Hero Section (Shop Tab only) */}
      {activeTab === 'shop' && (
        <section className="bg-linear-to-b from-amber-500/5 to-transparent border-b border-slate-50/50 py-12 md:py-16 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
            
            {/* Elegant Background Visual Accents */}
            <div className="absolute top-1/2 left-10 -translate-y-1/2 opacity-5 select-none pointer-events-none hidden lg:block text-9xl">🍇</div>
            <div className="absolute top-1/2 right-10 -translate-y-1/2 opacity-5 select-none pointer-events-none hidden lg:block text-9xl">🧀</div>

            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-1.5 bg-amber-50 border border-amber-200/60 text-amber-900 px-3.5 py-1.5 rounded-full text-xs font-bold tracking-wider uppercase mb-5"
            >
              <Award size={13} className="text-amber-600" />
              <span>Garantie d'Authenticité Directe d'Espagne</span>
            </motion.div>

            <motion.h2 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight max-w-4xl mx-auto leading-tight"
            >
              Le meilleur du terroir espagnol <span className="text-red-600 block sm:inline">livré à votre table</span>
            </motion.h2>

            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="text-base sm:text-lg text-slate-500 font-medium max-w-2xl mx-auto mt-4 leading-relaxed font-sans"
            >
              Jambons Pata Negra fondants, huiles d'olive fruitées, riz bomba de Valence et douceurs traditionnelles d'Alicante sélections prestigieuses.
            </motion.p>

            {/* Quick feature indicators */}
            <div className="flex flex-wrap justify-center gap-x-8 gap-y-3 mt-8 text-slate-400 font-bold text-xs">
              <span className="flex items-center gap-1.5"><Truck size={14} className="text-red-500" /> Expédition Directe</span>
              <span className="flex items-center gap-1.5"><Clock size={14} className="text-amber-500" /> Fraîcheur Préservée</span>
              <span className="flex items-center gap-1.5"><CheckCircle2 size={14} className="text-green-500" /> Traçabilité IGP</span>
            </div>

          </div>
        </section>
      )}

      {/* 4. Main Content Body */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* SHOP TAB VIEW */}
        {activeTab === 'shop' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Products grid and search filter sidebar (Left Column) */}
            <div className="lg:col-span-8 space-y-6">
              
              {/* Filter controls box */}
              <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs space-y-4">
                
                {/* Line 1: Search and sorting */}
                <div className="flex flex-col sm:flex-row gap-3">
                  {/* Search Bar */}
                  <div className="relative flex-1">
                    <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      placeholder="Rechercher un produit, une origine (ex: Jaén, Valence)..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-100 rounded-xl pl-10 pr-4 py-3 text-xs focus:outline-none focus:ring-1 focus:ring-red-500 focus:bg-white transition-all placeholder-slate-400 font-medium"
                      id="search-input"
                    />
                  </div>
                  
                  {/* Sorting dropdown */}
                  <div className="relative shrink-0 min-w-[170px]">
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-100 rounded-xl px-3.5 py-3 text-xs focus:outline-none focus:ring-1 focus:ring-red-500 cursor-pointer font-bold text-slate-700 appearance-none bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%20fill%3D%22none%22%20stroke%3D%22currentColor%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22m6%209%206%206%206-6%22%2F%3E%3C%2Fsvg%3E')] bg-[length:14px] bg-[right_12px_center] bg-no-repeat"
                      id="sort-select"
                    >
                      <option value="default">↕ Trier par défaut</option>
                      <option value="price-asc">📈 Prix croissant</option>
                      <option value="price-desc">📉 Prix décroissant</option>
                      <option value="popularity">★ Les mieux notés</option>
                    </select>
                  </div>
                </div>

                {/* Line 2: Category Filters */}
                <div className="flex flex-wrap items-center gap-1.5 border-t border-slate-50 pt-3">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 mr-2 flex items-center gap-1">
                    <SlidersHorizontal size={11} />
                    Catégories :
                  </span>
                  
                  {[
                    { id: 'all', label: 'Touts les produits' },
                    { id: 'charcuterie', label: '🍖 Charcuterie' },
                    { id: 'epicerie', label: '🍯 Épicerie' },
                    { id: 'confiserie', label: '🍬 Confiseries' }
                  ].map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                        selectedCategory === cat.id 
                          ? 'bg-red-50 text-red-700 border border-red-200/50 shadow-2xs' 
                          : 'bg-transparent text-slate-500 hover:bg-slate-50 border border-transparent'
                      }`}
                      id={`cat-filter-${cat.id}`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>

              </div>

              {/* Products Catalog Listing */}
              <div className="relative">
                {filteredProducts.length === 0 ? (
                  <div className="text-center py-20 bg-white border border-slate-100 rounded-3xl p-8 shadow-sm">
                    <p className="text-slate-400 italic font-medium">Aucun produit ne correspond à vos critères de recherche.</p>
                    <button 
                      onClick={() => { setSearchQuery(''); setSelectedCategory('all'); }} 
                      className="mt-4 bg-slate-900 hover:bg-slate-800 text-white font-bold py-2 px-4 rounded-xl text-xs transition"
                      id="reset-filters-btn"
                    >
                      Réinitialiser les filtres
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6" id="products-list">
                    <AnimatePresence mode="popLayout">
                      {filteredProducts.map((prod) => (
                        <ProductCard
                          key={prod.id}
                          product={prod}
                          onAddToCart={handleAddToCart}
                          onSelectProduct={setSelectedProduct}
                        />
                      ))}
                    </AnimatePresence>
                  </div>
                )}
              </div>

            </div>

            {/* Desktop Sticky Cart column (Right Column) */}
            <div className="lg:col-span-4 hidden lg:block">
              <CartSection
                cart={cart}
                onUpdateQty={handleUpdateQty}
                onRemoveItem={handleRemoveItem}
                onClearCart={handleClearCart}
                onPlaceOrder={handlePlaceOrder}
              />
            </div>

          </div>
        )}

        {/* ORDER TRACKING HISTORY TAB VIEW */}
        {activeTab === 'orders' && (
          <OrderHistory
            orders={orders}
            onRefreshStatuses={handleRefreshStatuses}
          />
        )}

      </main>

      {/* 5. Mobile sliding cart sheet */}
      <AnimatePresence>
        {isCartOpen && (
          <div className="fixed inset-0 z-50 lg:hidden" id="mobile-cart-drawer-root">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-xs"
            />
            
            {/* Drawer sheet body */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="absolute right-0 top-0 bottom-0 max-w-md w-full bg-white shadow-2xl flex flex-col h-full overflow-y-auto"
            >
              <CartSection
                cart={cart}
                onUpdateQty={handleUpdateQty}
                onRemoveItem={handleRemoveItem}
                onClearCart={handleClearCart}
                onPlaceOrder={handlePlaceOrder}
                isMobileDrawer={true}
                onCloseDrawer={() => setIsCartOpen(false)}
              />
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 6. IMMERSIVE PRODUCT DETAIL MODAL */}
      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      {/* 7. GORGEOUS CHECKOUT SUCCESS MODAL (replaces crude browser alert) */}
      <AnimatePresence>
        {lastPlacedOrder && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4" id="success-order-modal">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-slate-900/70 backdrop-blur-md"
            />

            {/* Modal Body Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 30 }}
              transition={{ type: 'spring', damping: 20 }}
              className="bg-white rounded-3xl p-6 md:p-8 max-w-xl w-full text-center relative shadow-2xl z-10 border border-slate-100 overflow-hidden"
            >
              {/* Red-Yellow Spanish Ribbon Visual */}
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-linear-to-r from-red-600 via-yellow-400 to-red-600" />

              {/* Checked Icon */}
              <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-5 shadow-xs">
                <CheckCircle2 size={36} className="text-emerald-500 animate-pulse" />
              </div>

              {/* Title */}
              <h3 className="font-serif text-2xl md:text-3xl font-black text-slate-900 tracking-tight leading-tight">
                ¡Muchas Gracias {lastPlacedOrder.client.name}!
              </h3>
              <p className="text-slate-500 font-medium text-sm mt-2">
                Votre commande a été validée et enregistrée avec succès.
              </p>

              {/* Order quick overview */}
              <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4 my-6 text-left space-y-2 text-xs">
                <div className="flex justify-between border-b border-slate-150 pb-2">
                  <span className="text-slate-400 font-semibold uppercase">Référence Commande</span>
                  <span className="font-mono font-extrabold text-slate-800">{lastPlacedOrder.id}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500 font-medium">Adresse de livraison</span>
                  <span className="font-bold text-slate-700 truncate max-w-[200px]" title={lastPlacedOrder.client.address}>{lastPlacedOrder.client.address}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500 font-medium">Montant total réglé</span>
                  <span className="font-black text-red-600 font-serif">{lastPlacedOrder.total.toFixed(2)} €</span>
                </div>
                <div className="flex justify-between text-slate-500 border-t border-slate-150 pt-2 font-medium">
                  <span>Livraison estimée</span>
                  <span className="font-bold text-emerald-600">{lastPlacedOrder.estimatedDelivery}</span>
                </div>
              </div>

              <p className="text-[11px] text-slate-400 leading-relaxed">
                Elle sera expédiée directement de nos producteurs partenaires d'Espagne. Un conseiller pourra vous contacter par téléphone au <span className="font-bold text-slate-700">{lastPlacedOrder.client.phone}</span> en cas de besoin pour la livraison.
              </p>

              {/* CTA buttons */}
              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => {
                    setLastPlacedOrder(null);
                    setActiveTab('orders');
                  }}
                  className="flex-1 bg-slate-900 hover:bg-slate-800 text-white font-extrabold py-3.5 px-6 rounded-xl text-xs tracking-wider uppercase transition-all shadow-md flex items-center justify-center gap-1.5 cursor-pointer"
                  id="success-track-btn"
                >
                  <span>Suivre mon colis en temps réel</span>
                  <ArrowUpRight size={14} />
                </button>
                
                <button
                  onClick={() => setLastPlacedOrder(null)}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold py-3.5 px-6 rounded-xl text-xs transition-colors cursor-pointer"
                  id="success-close-btn"
                >
                  Continuer mes achats
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 8. Notification Toast System */}
      <NotificationToast toasts={toasts} onClose={removeToast} />

      {/* 9. Footer */}
      <footer className="bg-slate-900 text-slate-400 mt-20 border-t border-slate-850">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <span className="text-2xl" role="img" aria-label="Espagne">🇪🇸</span>
                <span className="font-serif font-black text-lg text-white">Sabor de España</span>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">
                Le meilleur du terroir espagnol sélectionné avec soin et expédié directement depuis la péninsule ibérique. Une expérience culinaire de prestige.
              </p>
            </div>
            
            <div className="space-y-3">
              <h5 className="text-xs font-extrabold uppercase tracking-widest text-slate-200">Garanties</h5>
              <ul className="space-y-2 text-xs">
                <li className="flex items-center gap-2">
                  <span className="text-red-500">•</span> Authenticité 100% certifiée
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-red-500">•</span> Chaîne du froid respectée
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-red-500">•</span> Direct producteurs espagnols
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h5 className="text-xs font-extrabold uppercase tracking-widest text-slate-200">Modes de Paiement</h5>
              <p className="text-xs text-slate-500 leading-relaxed">
                Paiement direct sécurisé par carte bancaire. Les données de transaction sont chiffrées selon les standards de sécurité les plus élevés.
              </p>
              <div className="flex gap-2 text-xl filter opacity-40 select-none">
                💳 🏦 💵
              </div>
            </div>
          </div>

          <div className="border-t border-slate-800 mt-10 pt-6 text-center text-xs text-slate-600">
            <p>&copy; {new Date().getFullYear()} Sabor de España. Tous droits réservés.</p>
            <p className="mt-1">Fait avec passion pour la gastronomie espagnole.</p>
          </div>
        </div>
      </footer>

    </div>
  );
}
