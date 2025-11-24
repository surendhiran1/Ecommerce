import React, { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

export default function ProductCard({ product }) {
  const { addToCart } = useContext(CartContext);

  return (
    <Card
      sx={{
        maxWidth: 345,
        m: 1,
        transition: 'transform 0.3s ease, box-shadow 0.3s ease',
        cursor: 'pointer',
        '&:hover': {
          transform: 'translateY(-8px)',
          boxShadow: '0 12px 20px rgba(0,0,0,0.15)',
        },
      }}
    >
      <CardMedia
        component="img"
        alt={product.name}
        height="200"
        image={product.image}
        title={product.name}
      />
      <CardContent>
        <Typography gutterBottom variant="h6" component="div">
          {product.name}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          ${product.price.toFixed(2)}
        </Typography>
      </CardContent>
      <CardActions>
        <Button
          size="small"
          variant="contained"
          onClick={() => addToCart(product)}
          sx={{
            transition: 'background-color 0.3s, box-shadow 0.3s',
            '&:hover': {
              boxShadow: '0 4px 12px rgba(25, 118, 210, 0.4)',
            },
          }}
        >
          Add to Cart
        </Button>
      </CardActions>
    </Card>
  );
}
