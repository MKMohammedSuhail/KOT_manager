import React from "react";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Stack from "@mui/material/Stack";
const Cart = ({ cartItems, onUpdateQuantity, onRemoveItem }) => {
  const getTotal = () =>
    cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <>
    <div className="cart">
      <h2>Your Cart</h2>
      {cartItems.length === 0 ? (
        <p>The cart is empty.</p>
      ) : (
        <Box>
          {cartItems.map((item) => (
            <Card key={item.id} sx={{color:"primary.main", m:2, p:2, display:"flex", justifyContent:"space-between", alignItems:"center"}}>
              
              <Stack direction="row" spacing={2} alignItems="center">
                <Typography variant="h5">{item.name}</Typography> 
                </Stack>
              <Stack direction="row" spacing={2} alignItems="center">
               <Button variant="contained" color="primary" size="small"
                      onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
              > +
               </Button>
                <Typography> {item.quantity}</Typography>
                 <Button variant="contained" color="primary" size="small"
                      onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                      disabled={item.quantity <= 1}
              > -
              </Button>
              
              
              <Typography sx={{fontSize:20}}>Price: ₹{item.quantity*item.price}</Typography>
              <Button variant="contained" size="small" sx={{backgroundColor:"red",m:2}} onClick={() => onRemoveItem(item.id)}>x</Button>
           </Stack>
            </Card>
          ))}
        </Box>
      )}
      <h3>Total: ₹{getTotal().toFixed(2)}</h3>
    </div>
    </>
  );
};

export default Cart;
