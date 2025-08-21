import React from "react";

function Orders({ orders }) {
  return (
    <div className="orders">
      <h2>Current Orders</h2>
      {orders && orders.length > 0 ? (
        <ul>
          {orders.map((item, idx) => (
            <li key={idx}>
              {item.name} - ₹{item.price.toFixed(2)}
            </li>
          ))}
        </ul>
      ) : (
        <p>No orders yet.</p>
      )}
    </div>
  );
}

export default Orders;