import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle, AlertCircle, X, Sparkles } from 'lucide-react';

export interface ToastMessage {
  id: string;
  text: string;
  type: 'success' | 'error' | 'promo';
}

interface NotificationToastProps {
  toasts: ToastMessage[];
  onClose: (id: string) => void;
}

export default function NotificationToast({ toasts, onClose }: NotificationToastProps) {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-2.5 max-w-sm w-full pointer-events-none" id="notification-toasts-container">
      <AnimatePresence>
        {toasts.map((toast) => (
          <ToastItem key={toast.id} toast={toast} onClose={onClose} />
        ))}
      </AnimatePresence>
    </div>
  );
}

function ToastItem({ toast, onClose }: { key?: React.Key; toast: ToastMessage; onClose: (id: string) => void }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose(toast.id);
    }, 4000);
    return () => clearTimeout(timer);
  }, [toast.id, onClose]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -10, scale: 0.9 }}
      transition={{ type: 'spring', damping: 15, stiffness: 300 }}
      className={`pointer-events-auto flex items-center justify-between p-4 rounded-2xl shadow-xl border bg-white ${
        toast.type === 'success' ? 'border-emerald-100 shadow-emerald-600/5' :
        toast.type === 'promo' ? 'border-amber-100 shadow-amber-600/5' : 'border-red-100 shadow-red-600/5'
      }`}
      id={`toast-item-${toast.id}`}
    >
      <div className="flex items-center gap-3">
        {toast.type === 'success' && (
          <div className="w-8 h-8 bg-emerald-50 rounded-full flex items-center justify-center shrink-0">
            <CheckCircle size={16} className="text-emerald-600" />
          </div>
        )}
        {toast.type === 'promo' && (
          <div className="w-8 h-8 bg-amber-50 rounded-full flex items-center justify-center shrink-0">
            <Sparkles size={16} className="text-amber-600" />
          </div>
        )}
        {toast.type === 'error' && (
          <div className="w-8 h-8 bg-red-50 rounded-full flex items-center justify-center shrink-0">
            <AlertCircle size={16} className="text-red-600" />
          </div>
        )}
        <p className="text-xs font-bold text-slate-800 leading-snug">{toast.text}</p>
      </div>

      <button
        onClick={() => onClose(toast.id)}
        className="p-1 hover:bg-slate-50 text-slate-400 hover:text-slate-600 rounded-lg transition-colors ml-3 shrink-0"
        aria-label="Fermer"
        id={`close-toast-${toast.id}`}
      >
        <X size={14} />
      </button>
    </motion.div>
  );
}
