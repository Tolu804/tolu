import React from 'react';
import { useParams } from 'react-router-dom';
import {
  Container,
  Typography,
  Box,
  Button,
  Paper,
  Rating,
  Divider,
  TextField,
} from '@mui/material';
import { Grid } from '../components/Grid';
import { useAppSelector } from '../hooks';
import { GridProps } from '../types';
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart';

const ProductDetails = () => {
  const { id } = useParams();

  // Mock product data - will be replaced with Redux store data
  const product = {
    id: parseInt(id || '1'),
    name: 'Professional Basketball',
    price: 89.99,
    description: 'Official size and weight basketball designed for professional play. Features superior grip and durability.',
    image: 'https://via.placeholder.com/600',
    rating: 4.5,
    reviews: [
      {
        id: 1,
        user: 'John D.',
        rating: 5,
        comment: 'Excellent quality basketball, perfect for both indoor and outdoor courts.'
      },
      {
        id: 2,
        user: 'Sarah M.',
        rating: 4,
        comment: 'Good grip and durability. Slightly expensive but worth the investment.'
      }
    ],
    specs: {
      material: 'Premium composite leather',
      size: 'Official size 7 (29.5")',
      weight: '22 oz',
      inflation: '7-9 PSI'
    }
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 8 }}>
      <Grid container spacing={4} component="div">
        <Grid item xs={12} md={6} component="div">
          <Paper elevation={3}>
            <img 
              src={product.image} 
              alt={product.name}
              style={{ width: '100%', height: 'auto' }}
            />
          </Paper>
        </Grid>

        <Grid item xs={12} md={6}>
          <Typography variant="h4" gutterBottom>
            {product.name}
          </Typography>

          <Box sx={{ mb: 2, display: 'flex', alignItems: 'center' }}>
            <Rating value={product.rating} precision={0.5} readOnly />
            <Typography variant="body2" sx={{ ml: 1 }}>
              ({product.reviews.length} reviews)
            </Typography>
          </Box>

          <Typography variant="h5" color="primary" sx={{ mb: 2 }}>
            ${product.price.toFixed(2)}
          </Typography>

          <Typography variant="body1" sx={{ mb: 3 }}>
            {product.description}
          </Typography>

          <Box sx={{ mb: 3 }}>
            <Typography variant="h6" gutterBottom>
              Specifications
            </Typography>
            {Object.entries(product.specs).map(([key, value]) => (
              <Typography key={key} variant="body2" sx={{ mb: 1 }}>
                <strong>{key.charAt(0).toUpperCase() + key.slice(1)}:</strong> {value}
              </Typography>
            ))}
          </Box>

          <Button 
            variant="contained" 
            size="large"
            startIcon={<AddShoppingCartIcon />}
            sx={{ mb: 4 }}
          >
            Add to Cart
          </Button>

          <Divider sx={{ mb: 3 }} />

          <Typography variant="h6" gutterBottom>
            Customer Reviews
          </Typography>

          {product.reviews.map(review => (
            <Box key={review.id} sx={{ mb: 2 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                <Typography variant="subtitle2" sx={{ mr: 1 }}>
                  {review.user}
                </Typography>
                <Rating value={review.rating} size="small" readOnly />
              </Box>
              <Typography variant="body2" color="text.secondary">
                {review.comment}
              </Typography>
            </Box>
          ))}

          <Box sx={{ mt: 3 }}>
            <Typography variant="h6" gutterBottom>
              Write a Review
            </Typography>
            <Rating sx={{ mb: 2 }} />
            <TextField
              fullWidth
              multiline
              rows={4}
              placeholder="Share your thoughts about this product..."
              sx={{ mb: 2 }}
            />
            <Button variant="contained">
              Submit Review
            </Button>
          </Box>
        </Grid>
      </Grid>
    </Container>
  );
};

export default ProductDetails;
