import React, { useState } from 'react';
import { X, ShoppingBag, Plus, Minus, Trash2, CheckCircle2, ArrowRight } from 'lucide-react';

export default function CartDrawer({ isOpen, onClose, cartItems, onUpdateQuantity, onRemoveItem, onClearCart }) {
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);

  if (!isOpen) return null;

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const deliveryFee = subtotal > 0 ? 40 : 0;
  const grandTotal = subtotal + deliveryFee;

  const handleCheckout = () => {
    setIsCheckingOut(true);
    setTimeout(() => {
      setIsCheckingOut(false);
      setOrderComplete(true);
      onClearCart();
    }, 1500);
  };

  const handleReset = () => {
    setOrderComplete(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/75 backdrop-blur-md transition-opacity duration-300"
      />

      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-coffee-dark border-l border-coffee-caramel/20 text-coffee-cream flex flex-col justify-between shadow-2xl relative">
          
          {/* Header */}
          <div className="p-6 border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <ShoppingBag className="w-5 h-5 text-coffee-caramel" />
              <h3 className="font-serif text-2xl text-coffee-cream font-medium tracking-wide">
                Your Coffee Cart
              </h3>
            </div>

            <button
              onClick={onClose}
              className="p-2 text-coffee-muted hover:text-coffee-caramel transition-colors bg-transparent border-0 cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Body Content */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {orderComplete ? (
              <div className="flex flex-col items-center justify-center h-full text-center py-12">
                <div className="w-16 h-16 rounded-full bg-coffee-caramel/20 border border-coffee-caramel text-coffee-caramel flex items-center justify-center mb-6 animate-pulse">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h4 className="font-serif text-3xl text-coffee-cream font-light mb-3">
                  Order Placed!
                </h4>
                <p className="text-xs text-coffee-muted font-sans leading-relaxed mb-8 max-w-xs">
                  Your artisanal coffee order has been sent to our master barista. Estimated delivery: 30 mins.
                </p>
                <button
                  onClick={handleReset}
                  className="btn-primary py-3 px-8 text-xs"
                >
                  RETURN TO HOME
                </button>
              </div>
            ) : cartItems.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center py-16 text-coffee-muted">
                <ShoppingBag className="w-12 h-12 text-coffee-caramel/40 mb-4 stroke-1" />
                <p className="font-serif text-xl text-coffee-cream mb-2">Your Cart is Empty</p>
                <p className="text-xs font-sans max-w-xs">
                  Explore our specialty Arabica menu and add your favorite creation to cart.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {cartItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-4 p-4 rounded-lg bg-coffee-espresso border border-white/10"
                  >
                    <img
                      src={item.image}
                      onError={(e) => { e.target.src = item.fallbackImage; }}
                      alt={item.name}
                      className="w-16 h-16 rounded object-cover border border-white/10"
                    />

                    <div className="flex-1">
                      <h4 className="font-serif text-lg text-coffee-cream font-medium">
                        {item.name}
                      </h4>
                      <span className="text-xs text-coffee-caramel font-semibold font-sans">
                        ₹{item.price} each
                      </span>

                      {/* Quantity Controls */}
                      <div className="flex items-center gap-3 mt-2">
                        <button
                          onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                          className="w-6 h-6 rounded bg-white/10 hover:bg-coffee-caramel hover:text-coffee-dark flex items-center justify-center text-xs transition-colors border-0 cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-bold font-sans">{item.quantity}</span>
                        <button
                          onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                          className="w-6 h-6 rounded bg-white/10 hover:bg-coffee-caramel hover:text-coffee-dark flex items-center justify-center text-xs transition-colors border-0 cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>

                    <div className="flex flex-col items-end gap-3">
                      <span className="font-serif text-lg text-coffee-cream font-bold">
                        ₹{item.price * item.quantity}
                      </span>
                      <button
                        onClick={() => onRemoveItem(item.id)}
                        className="text-coffee-muted hover:text-red-400 transition-colors p-1 bg-transparent border-0 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer Summary & Checkout */}
          {!orderComplete && cartItems.length > 0 && (
            <div className="p-6 border-t border-white/10 bg-coffee-espresso space-y-4">
              <div className="space-y-2 text-xs font-sans text-coffee-muted">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>₹{subtotal}</span>
                </div>
                <div className="flex justify-between">
                  <span>Express Delivery</span>
                  <span>₹{deliveryFee}</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-white/10 text-sm font-serif text-coffee-cream font-bold">
                  <span>Total</span>
                  <span className="text-coffee-caramel text-xl">₹{grandTotal}</span>
                </div>
              </div>

              <button
                onClick={handleCheckout}
                disabled={isCheckingOut}
                className="btn-primary w-full py-4 text-xs font-bold tracking-[0.2em] flex items-center justify-center gap-2"
              >
                {isCheckingOut ? (
                  <span>PROCESSING...</span>
                ) : (
                  <>
                    <span>CHECKOUT NOW (₹{grandTotal})</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
