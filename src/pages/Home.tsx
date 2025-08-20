import React from 'react';
import { Container, Typography, Box } from '@mui/material';
import { Grid } from '../components/Grid';
import ProductCard from '../components/ProductCard';
import { products } from '../data/mockProducts';

const Home = () => {
  // Get 3 featured products
  const featuredProducts = products.slice(0, 3);

  return (
    <Container maxWidth="lg" sx={{ mt: 4 }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h3" component="h1" gutterBottom>
          Welcome to Tech Haven
        </Typography>
        <Typography variant="h6" color="text.secondary" paragraph>
          Discover the latest in technology and gaming equipment
        </Typography>
      </Box>

      <Typography variant="h4" sx={{ mb: 3 }}>
        Featured Products
      </Typography>
      
      <Grid container spacing={4}>
        {featuredProducts.map((product) => (
          <Grid item key={product.id} xs={12} sm={6} md={4}>
            <ProductCard {...product} />
          </Grid>
        ))}
      </Grid>
    </Container>
  );
};

export default Home;
