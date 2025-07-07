import { useState, useCallback, useEffect } from "react";

export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
  category: string;
}

export function useShoppingCart() {
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    // Load cart from localStorage on init
    const savedCart = localStorage.getItem("shoppingCart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("shoppingCart", JSON.stringify(cartItems));
  }, [cartItems]);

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
    (method: "paypal" | "cashapp", contactInfo?: any) => {
      const total = cartItems.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0,
      );
      const tax = total * 0.08;
      const shipping = 9.99;
      const finalTotal = total + tax + shipping;

      // Log order for business purposes
      const orderData = {
        orderId: `ORDER-${Date.now()}`,
        items: cartItems,
        subtotal: total,
        tax,
        shipping,
        total: finalTotal,
        contactInfo,
        paymentMethod: method,
        timestamp: new Date().toISOString(),
      };

      console.log("Order placed:", orderData);

      if (method === "paypal") {
        // PayPal integration with order details
        const itemsList = cartItems
          .map((item) => `${item.name} (x${item.quantity})`)
          .join(", ");
        window.open(
          `https://www.paypal.com/cgi-bin/webscr?cmd=_xclick&business=your-paypal-email@example.com&currency_code=USD&amount=${finalTotal.toFixed(2)}&item_name=Lilly's Fashion Order: ${itemsList}`,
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

      // Show success message with contact info
      const customerName = contactInfo
        ? `${contactInfo.firstName} ${contactInfo.lastName}`
        : "Customer";
      alert(
        `Thank you ${customerName}! Your payment of $${finalTotal.toFixed(2)} has been initiated via ${method}. You will receive a confirmation email shortly.`,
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
