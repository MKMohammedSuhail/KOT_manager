import Typography from "@mui/material/Typography";
import Card from "@mui/material/Card";
function FoodItem({ food, onAddToCart }) {
  const handleAddToCart = () => {
    onAddToCart(food);
  };

  return (
      <Card  sx={{color:"primary.main", m:2, p:2, display:"flex", justifyContent:"space-between", alignItems:"center"}}>
      <Typography>{food.name}</Typography>
      <Typography>{food.cat}</Typography>
      <Typography>₹{food.price.toFixed(2)}</Typography>
      <button onClick={handleAddToCart}>Add to Cart</button>
    </Card>
  );
}
export default FoodItem;