import React, { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Button from '@mui/material/Button';
import ProductCard from '../components/ProductCard';

const backgroundStyles = {
  minHeight: '100vh',
  background: `linear-gradient(45deg, rgba(25, 118, 210, 0.6), rgba(245, 0, 87, 0.6), rgba(255, 193, 7, 0.6))`,
  backgroundSize: '600% 600%',
  animation: 'gradientAnimation 15s ease infinite',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  alignItems: 'center',
  p: 2,
};

const heroBannerStyles = {
  color: 'white',
  p: 6,
  borderRadius: 4,
  textAlign: 'center',
  mb: 6,
  boxShadow: '0 4px 15px rgba(25, 118, 210, 0.3)',
  backgroundColor: 'rgba(25, 118, 210, 0.4)', 
};

const containerStyles = {
  p: { xs: 2, md: 4 },
  maxWidth: 1200,
  mx: 'auto',
  width: '100%',
};

const featuredTitleStyles = {
  mb: 3,
  fontWeight: 700,
  textAlign: 'center',
  color: '#ffffff',
  textTransform: 'uppercase',
  letterSpacing: '0.1em',
  textShadow: '0 0 5px rgba(0,0,0,0.5)',
};

const styleSheet = `
@keyframes gradientAnimation {
  0% {background-position:0% 50%;}
  50% {background-position:100% 50%;}
  100% {background-position:0% 50%;}
}
`

if (typeof document !== 'undefined') {
  const styleTag = document.createElement('style');
  styleTag.type = 'text/css';
  styleTag.appendChild(document.createTextNode(styleSheet));
  document.head.appendChild(styleTag);
}

export default function Home() {
  const { products } = useContext(CartContext);
  const featuredProducts = products.slice(0, 3);

  return (
    <Box sx={backgroundStyles}>
      <Box sx={containerStyles}>
        {/* Hero Banner */}
        <Box sx={heroBannerStyles}>
          <Typography variant="h3" gutterBottom>
            Welcome to MyShop
          </Typography>
          <Typography variant="h6" gutterBottom>
            Your one-stop shop for all your needs
          </Typography>
          <Button
            variant="contained"
            size="large"
            href="/products"
            sx={{ mt: 2, fontWeight: 600, borderRadius: 2 }}
          >
            Shop Now
          </Button>
        </Box>

        {/* Featured Products */}
        <Typography variant="h4" sx={featuredTitleStyles}>
          Featured Products
        </Typography>
        <Grid container spacing={4}>
          {featuredProducts.map((product) => (
            <Grid item xs={12} sm={6} md={4} key={product.id}>
              <ProductCard product={product} />
            </Grid>
          ))}
        </Grid>
      </Box>
    </Box>
  );
}
