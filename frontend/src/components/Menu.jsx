import React, { useState } from "react";
import FoodItem from "./FoodItem";

function Menu({ foods, onAddToCart }) {
  return (
    <div>
      {foods.map((food) => (
        <FoodItem key={food.id} food={food} onAddToCart={onAddToCart} />
      ))}
    </div>
  );
}

export default Menu;