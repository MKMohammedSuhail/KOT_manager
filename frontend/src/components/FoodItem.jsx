function FoodItem({ food, onAddToCart }) {
  const handleAddToCart = () => {
    onAddToCart(food);
  };

  return (
    <div className="food-item">
      <h3>{food.name}</h3>
      <h4>{food.cat}</h4>
      <span>₹{food.price.toFixed(2)}</span>
      <button onClick={handleAddToCart}>Add to Cart</button>
    </div>
  );
}
export default FoodItem;