import React, { useContext } from 'react';
import { useParams } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';

const containerStyles = {
  p: { xs: 2, md: 4 },
  maxWidth: 650,
  mx: 'auto',
  backgroundColor: '#fff',
  borderRadius: 3,
  boxShadow: '0 12px 28px rgba(0,0,0,0.12)',
  mt: 6,
  mb: 8,
};

const imageStyles = {
  width: '100%',
  borderRadius: 12,
  boxShadow: '0 8px 24px rgba(0,0,0,0.18)',
  mb: 3,
};

export default function ProductDetails() {
  const { id } = useParams();
  const { products, addToCart } = useContext(CartContext);
  const product = products.find((p) => p.id === id);

  if (!product) {
    return <Typography variant="h5">Product not found.</Typography>;
  }

  return (
    <Box sx={containerStyles}>
      <img src={product.image} alt={product.name} style={imageStyles} />
      <Typography variant="h4" mt={2} mb={2} fontWeight={700} color="#1976d2">
        {product.name}
      </Typography>
      <Typography variant="h6" color="text.secondary" gutterBottom fontWeight={600} sx={{ mb: 3 }}>
        ${product.price.toFixed(2)}
      </Typography>
      <Typography variant="body1" paragraph sx={{ mb: 4 }}>
        {product.description}
      </Typography>
      <Button
        variant="contained"
        onClick={() => addToCart(product)}
        sx={{
          borderRadius: 3,
          fontWeight: 600,
          boxShadow: '0 6px 16px rgba(25, 118, 210, 0.35)',
          '&:hover': {
            boxShadow: '0 9px 24px rgba(25, 118, 210, 0.5)',
          },
        }}
      >
        Add to Cart
      </Button>
    </Box>
  );
}
