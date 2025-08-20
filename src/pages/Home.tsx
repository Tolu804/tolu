import React from 'react';
import { Container, Typography, Grid, Box } from '@mui/material';
import ProductCard from '../components/ProductCard';

const Home = () => {
  return (
    <Container maxWidth="lg" sx={{ mt: 4 }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h3" component="h1" gutterBottom>
          Welcome to Sports Store
        </Typography>
        <Typography variant="h6" color="text.secondary" paragraph>
          Discover premium sports equipment and gear for every athlete
        </Typography>
      </Box>

      <Typography variant="h4" sx={{ mb: 3 }}>
        Featured Products
      </Typography>
      
      <Grid container spacing={4}>
        {/* Product cards will be mapped here */}
      </Grid>
    </Container>
  );
};

export default Home;
