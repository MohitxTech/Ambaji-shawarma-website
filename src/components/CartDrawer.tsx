import { motion, AnimatePresence } from 'motion/react';
import { X, Plus, Minus, Trash2, ShoppingBag, MessageCircle } from 'lucide-react';
import { useCart } from '@/hooks/useCart';
import { CAFE_INFO } from '@/data/menu';

export function CartDrawer() {
  const { lines, subtotal, count, isOpen, close, increment, decrement, remove, clear } = useCart();

  const buildWhatsAppUrl = () => {
    if (lines.length === 0) return null;
    const lineText = lines
      .map((l) => `• ${l.qty}x ${l.item.name} — ₹${l.qty * l.item.price}`)
      .join('\n');
    const message = `Hello Ambaji Shawarma! I'd like to place an order:\n\n${lineText}\n\nSubtotal: ₹${subtotal}\n\nThank you!`;
    return `https://wa.me/${CAFE_INFO.whatsapp}?text=${encodeURIComponent(message)}`;
  };

  const handleOrder = () => {
    const url = buildWhatsAppUrl();
    if (url) window.open(url, '_blank');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            className="fixed inset-0 z-[80] bg-black/70 backdrop-blur-sm"
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 280 }}
            className="fixed right-0 top-0 z-[90] flex h-full w-full max-w-md flex-col bg-charcoal-900 shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/5 px-6 py-5">
              <div className="flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-full bg-ember-500/10 text-ember-400">
                  <ShoppingBag className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="font-display text-lg font-bold text-cream-50">Your Order</h2>
                  <p className="text-xs text-cream-200/50">{count} item{count !== 1 ? 's' : ''}</p>
                </div>
              </div>
              <button
                onClick={close}
                className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-cream-200 transition-colors hover:border-ember-400 hover:text-ember-300"
                aria-label="Close cart"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-4">
              {lines.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center gap-4 text-center">
                  <div className="grid h-20 w-20 place-items-center rounded-full bg-white/[0.03] text-cream-200/30">
                    <ShoppingBag className="h-9 w-9" />
                  </div>
                  <div>
                    <p className="font-display text-lg text-cream-100">Your cart is empty</p>
                    <p className="mt-1 text-sm text-cream-200/50">Add some shawarma to get started!</p>
                  </div>
                  <button onClick={close} className="btn-ghost mt-2">Browse Menu</button>
                </div>
              ) : (
                <ul className="space-y-3">
                  <AnimatePresence initial={false}>
                    {lines.map((l) => (
                      <motion.li
                        key={l.item.id}
                        layout
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="flex gap-3 rounded-2xl border border-white/5 bg-charcoal-950/40 p-3"
                      >
                        <img
                          src={l.item.image}
                          alt={l.item.name}
                          className="h-16 w-16 shrink-0 rounded-xl object-cover"
                          loading="lazy"
                        />
                        <div className="flex flex-1 flex-col">
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="text-sm font-semibold leading-tight text-cream-100">{l.item.name}</h3>
                            <button
                              onClick={() => remove(l.item.id)}
                              className="text-cream-200/30 transition-colors hover:text-ember-400"
                              aria-label="Remove item"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                          <span className="mt-0.5 text-xs text-ember-400">₹{l.item.price} each</span>
                          <div className="mt-auto flex items-center justify-between pt-2">
                            <div className="flex items-center gap-2">
                              <button
                                onClick={() => decrement(l.item.id)}
                                className="grid h-7 w-7 place-items-center rounded-full border border-white/10 text-cream-200 transition-colors hover:border-ember-400 hover:text-ember-300 active:scale-90"
                                aria-label="Decrease quantity"
                              >
                                <Minus className="h-3.5 w-3.5" />
                              </button>
                              <span className="w-6 text-center text-sm font-semibold text-cream-100">{l.qty}</span>
                              <button
                                onClick={() => increment(l.item.id)}
                                className="grid h-7 w-7 place-items-center rounded-full border border-white/10 text-cream-200 transition-colors hover:border-ember-400 hover:text-ember-300 active:scale-90"
                                aria-label="Increase quantity"
                              >
                                <Plus className="h-3.5 w-3.5" />
                              </button>
                            </div>
                            <span className="font-display text-sm font-bold text-cream-50">
                              ₹{l.qty * l.item.price}
                            </span>
                          </div>
                        </div>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
              )}
            </div>

            {/* Footer */}
            {lines.length > 0 && (
              <div className="border-t border-white/5 px-6 py-5">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-cream-200/60">Subtotal</span>
                  <span className="font-display text-2xl font-bold text-ember-400">
                    ₹{subtotal}
                  </span>
                </div>
                <p className="mt-1 text-xs text-cream-200/40">
                  Final price confirmed on pickup / delivery.
                </p>
                <button
                  onClick={handleOrder}
                  className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-green-900/30 transition-all hover:brightness-110 active:scale-95"
                >
                  <MessageCircle className="h-5 w-5" /> Order on WhatsApp
                </button>
                <button
                  onClick={clear}
                  className="mt-3 inline-flex w-full items-center justify-center gap-2 text-xs font-medium text-cream-200/40 transition-colors hover:text-ember-400"
                >
                  <Trash2 className="h-3.5 w-3.5" /> Clear cart
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
