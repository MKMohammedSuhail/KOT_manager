import React, { useState } from "react";
import FoodItem from "./FoodItem";
import Typography from "@mui/material/Typography";
import TextField from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';
import IconButton from '@mui/material/IconButton';
import SearchIcon from '@mui/icons-material/Search';
import FilterListIcon from '@mui/icons-material/FilterList';
import Button from "@mui/material/Button";
import Popover from "@mui/material/Popover";
import Stack from "@mui/material/Stack"

function Menu({ foods, onAddToCart }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [category,setCategory]=useState('');
  const categories=["cooldrink","hotdrink"];
  const [anchorEl, setAnchorEl] = React.useState(null);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const open = Boolean(anchorEl);
  const id = open ? 'simple-popover' : undefined;
 
  const filteredFoods = foods.filter(food =>
    (food.name.toLowerCase().includes(searchQuery.toLowerCase())) && (category===''||food.category===category)
  );

  return (
    <div>
   <Typography variant="h5">Menu</Typography>
    <TextField
      label="Search"
      variant="outlined"
      onChange={(e) => setSearchQuery(e.target.value)}
      InputProps={{
        endAdornment: (
          <InputAdornment position="end">
            <IconButton>
              <SearchIcon />
            </IconButton>
          </InputAdornment>
        ),
      }}
      sx={{bgcolor:"white"}}
    />
    <Button size="large" sx={{height:"60px",width:"25px"}} onClick={handleClick}>
    <FilterListIcon size="large"></FilterListIcon>
    </Button>
     <Popover
        id={id}
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'left',
        }}
      >
      <Stack direction="column" >
        <Button key="noFilter" onClick={()=>{setCategory('')}}>No filter</Button>
       {categories.map((type)=>(
        <Button size="large" key={type} onClick={()=>{setCategory(type)}}>{type}</Button>
       ))
      }
      </Stack>
      </Popover>
      {filteredFoods.map((food) => (
        <FoodItem key={food.id} food={food} onAddToCart={onAddToCart} />
      ))}
    </div>
  );
}

export default Menu;