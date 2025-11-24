import React, { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import DeleteIcon from '@mui/icons-material/Delete';
import Grid from '@mui/material/Grid';
import { useTheme } from '@mui/material/styles';

export default function Cart() {
  const { cartItems, removeFromCart, updateQuantity } = useContext(CartContext);
  const theme = useTheme();

  const containerStyles = {
    p: { xs: 2, md: 4 },
    maxWidth: 900,
    mx: 'auto',
    backgroundColor: theme.palette.background.paper,
    borderRadius: theme.shape.borderRadius,
    boxShadow: theme.shadows[5],
    mt: 6,
    mb: 8,
  };

  const emptyCartTypographyStyles = {
    p: 4,
    fontWeight: 600,
    textAlign: 'center',
    color: theme.palette.text.secondary,
  };

  const cartItemContainerStyles = {
    mb: 3,
    borderRadius: theme.shape.borderRadius,
    padding: theme.spacing(1),
    boxShadow: theme.shadows[1],
    transition: 'box-shadow 0.3s ease',
    '&:hover': {
      boxShadow: theme.shadows[4],
    },
  };

  const cartItemQuantityContainerStyles = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-end',
  };

  const quantityTextFieldStyles = {
    width: 70,
    mr: 1,
  };

  const imageStyles = {
    width: '100%',
    borderRadius: theme.shape.borderRadius,
    boxShadow: theme.shadows[3],
  };

  const totalBoxStyles = {
    mt: theme.spacing(6),
    textAlign: 'right',
  };

  const proceedButtonStyles = {
    mt: theme.spacing(3),
    borderRadius: theme.shape.borderRadius,
    boxShadow: `0 6px 18px ${theme.palette.primary.main}66`,
    fontWeight: 600,
    '&:hover': {
      boxShadow: `0 9px 28px ${theme.palette.primary.main}88`,
    },
  };

  const quantityInputPropsStyles = {
    textAlign: 'center',
  };

  const handleQuantityChange = (id, quantity) => {
    const qty = parseInt(quantity, 10);
    if (!isNaN(qty) && qty > 0) {
      updateQuantity(id, qty);
    }
  };

  const totalAmount = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

  if (cartItems.length === 0) {
    return <Typography variant="h5" sx={emptyCartTypographyStyles}>Your cart is empty.</Typography>;
  }

  return (
    <Box sx={containerStyles}>
      <Typography variant="h4" gutterBottom>Shopping Cart</Typography>
      {cartItems.map((item) => (
        <Grid container spacing={2} key={item.id} alignItems="center" sx={cartItemContainerStyles}>
          <Grid item xs={3} sm={2}>
            <img src={item.image} alt={item.name} style={imageStyles} />
          </Grid>
          <Grid item xs={6} sm={7}>
            <Typography variant="h6">{item.name}</Typography>
            <Typography variant="body2">${item.price.toFixed(2)}</Typography>
          </Grid>
          <Grid item xs={3} sm={3} sx={cartItemQuantityContainerStyles}>
            <TextField
              type="number"
              inputProps={{ min: 1, style: quantityInputPropsStyles }}
              value={item.quantity}
              onChange={(e) => handleQuantityChange(item.id, e.target.value)}
              size="small"
              sx={quantityTextFieldStyles}
            />
            <IconButton color="error" onClick={() => removeFromCart(item.id)}>
              <DeleteIcon />
            </IconButton>
          </Grid>
        </Grid>
      ))}
      <Box sx={totalBoxStyles}>
        <Typography variant="h6">Total: ${totalAmount.toFixed(2)}</Typography>
        <Button variant="contained" href="/checkout" sx={proceedButtonStyles}>
          Proceed to Checkout
        </Button>
      </Box>
    </Box>
  );
}
