import React from 'react';

const Cart = ({ cartItems, onUpdateQuantity, onRemoveItem }) => {
    const getTotal = () =>
        cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

    return (
        <div className="cart">
            <h2>Your Cart</h2>
            {cartItems.length === 0 ? (
                <p>The cart is empty.</p>
            ) : (
                <ul>
                    {cartItems.map(item => (
                        <li key={item.id}>
                            <span>{item.name}</span> - 
                            <span>Qty: {item.quantity}</span> - 
                            <span>Price: ₹{item.price}</span>
                            <button onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}>+</button>
                            <button onClick={() => onUpdateQuantity(item.id, item.quantity - 1)} disabled={item.quantity <= 1}>-</button>
                            <button onClick={() => onRemoveItem(item.id)}>Remove</button>
                        </li>
                    ))}
                </ul>
            )}
            <h3>Total: ₹{getTotal().toFixed(2)}</h3>
        </div>
    );
};

export default Cart;