import React, { useContext, useState, useEffect } from 'react';
import { CartContext } from '../context/CartContext';
import { useSearchParams } from 'react-router-dom';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import ProductCard from '../components/ProductCard';
import SortFilter from '../components/SortFilter';

const containerStyles = {
  p: { xs: 2, md: 4 },
  maxWidth: 1200,
  mx: 'auto',
  mb: 6,
  backgroundColor: '#fff',
  borderRadius: 3,
  boxShadow: '0 8px 24px rgba(0,0,0,0.06)',
  minHeight: '80vh',
};

const sortFilterWrapperStyles = {
  mb: 3,
  p: 2,
  borderRadius: 3,
  boxShadow: 'inset 0 0 8px rgba(0,0,0,0.05)',
  backgroundColor: '#f9fafb',
};

export default function Products() {
  const { products } = useContext(CartContext);
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get('search') || '';

  const categories = [...new Set(products.map((p) => p.category))];

  const [filteredProducts, setFilteredProducts] = useState(products);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [sortOrder, setSortOrder] = useState('default');

  useEffect(() => {
    let filtered = products;

    if (searchQuery) {
      const lowerSearch = searchQuery.toLowerCase();
      filtered = filtered.filter((p) => p.name.toLowerCase().includes(lowerSearch));
    }

    if (selectedCategory) {
      filtered = filtered.filter((p) => p.category === selectedCategory);
    }

    if (sortOrder === 'priceLowHigh') {
      filtered = [...filtered].sort((a, b) => a.price - b.price);
    } else if (sortOrder === 'priceHighLow') {
      filtered = [...filtered].sort((a, b) => b.price - a.price);
    }

    setFilteredProducts(filtered);
  }, [products, searchQuery, selectedCategory, sortOrder]);

  return (
    <Box sx={containerStyles}>
      <Typography variant="h4" gutterBottom sx={{ mb: 3, fontWeight: 700, color: '#1976d2' }}>
        Products
      </Typography>
      <Box sx={sortFilterWrapperStyles}>
        <SortFilter
          categories={categories}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          sortOrder={sortOrder}
          setSortOrder={setSortOrder}
        />
      </Box>
      <Grid container spacing={4}>
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <Grid item xs={12} sm={6} md={4} key={product.id}>
              <ProductCard product={product} />
            </Grid>
          ))
        ) : (
          <Typography sx={{ mt: 4, fontStyle: 'italic' }}>No products found.</Typography>
        )}
      </Grid>
    </Box>
  );
}
