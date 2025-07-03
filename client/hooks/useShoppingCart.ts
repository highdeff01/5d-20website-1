import { useState, useCallback } from "react";

export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
  category: string;
}

export function useShoppingCart() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  const addToCart = useCallback((item: Omit<CartItem, "quantity">) => {
    setCartItems((prev) => {
      const existingItem = prev.find((cartItem) => cartItem.id === item.id);
      if (existingItem) {
        return prev.map((cartItem) =>
          cartItem.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem,
        );
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  }, []);

  const updateQuantity = useCallback((id: string, quantity: number) => {
    setCartItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity } : item)),
    );
  }, []);

  const removeItem = useCallback((id: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const clearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  const handleCheckout = useCallback(
    (method: "paypal" | "cashapp") => {
      const total = cartItems.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0,
      );
      const tax = total * 0.08;
      const finalTotal = total + tax;

      if (method === "paypal") {
        // PayPal integration
        window.open(
          `https://www.paypal.com/cgi-bin/webscr?cmd=_xclick&business=your-paypal-email@example.com&currency_code=USD&amount=${finalTotal.toFixed(2)}&item_name=Lilly's Fashion Order`,
          "_blank",
        );
      } else if (method === "cashapp") {
        // Cash App integration
        window.open(
          `https://cash.app/$YourCashAppHandle/${finalTotal.toFixed(2)}`,
          "_blank",
        );
      }

      // Clear cart after checkout
      clearCart();

      // Show success message
      alert(
        `Payment of $${finalTotal.toFixed(2)} initiated via ${method}. Thank you for your order!`,
      );
    },
    [cartItems, clearCart],
  );

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  return {
    cartItems,
    addToCart,
    updateQuantity,
    removeItem,
    clearCart,
    handleCheckout,
    cartCount,
    cartTotal,
  };
}
