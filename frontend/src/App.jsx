import './App.css'
import Menu from './components/Menu';
import Orders from './Orders';
import Cart from './components/Cart';
import { useState, useEffect } from 'react';

function App() {
  const [cartItems, setCartItems] = useState(() => {
    const saved = localStorage.getItem('cart');
    return saved ? JSON.parse(saved) : [];
  });

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cartItems));
  }, [cartItems]);
  const foods = [
    { id: 1, name: "Tea", category: "hotdrink", price: 12 },
    { id: 2, name: "Hot Chocolate", category: "hotdrink", price: 40 },
    { id: 3, name: "Hot Milk", category: "hotdrink", price: 25 },
    { id: 4, name: "Apple Juice", category: "cooldrink", price: 55 },
    { id: 5, name: "Mango Juice", category: "cooldrink", price: 50 },
    { id: 6, name: "Lemon Juice", category: "cooldrink", price: 25 },
  ];

  const [showOrders, setShowOrders] = useState(false);

  // Add to cart or update quantity if already present
  const handleAddToCart = (food) => {
    setCartItems((items) => {
      const existing = items.find((item) => item.id === food.id);
      if (existing) {
        return items.map((item) =>
          item.id === food.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      } else {
        return [...items, { ...food, quantity: 1 }];
      }
    });
  };

  const handleUpdateQuantity = (id, newQuantity) => {
    setCartItems((items) =>
      items.map((item) =>
        item.id === id ? { ...item, quantity: Math.max(1, newQuantity) } : item
      )
    );
  };

  const handleRemoveItem = (id) => {
    setCartItems((items) => items.filter((item) => item.id !== id));
  };

  return (
    <div>
      <button onClick={() => setShowOrders(!showOrders)}>
        {showOrders ? "Back to Menu" : "Go to Orders"}
      </button>
      <h1>Food Menu</h1>
      <Cart
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
      />
      {showOrders ? (
        <Orders orders={cartItems} />
      ) : (
        <Menu foods={foods} onAddToCart={handleAddToCart} />
      )}
    </div>
  );
}

export default App