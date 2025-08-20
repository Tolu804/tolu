import React from 'react';
import {
  Container,
  Typography,
  Paper,
  Box,
  Button,
  Divider,
  TextField,
} from '@mui/material';
import { Grid } from '../components/Grid';
import { GridProps } from '../types';
import DeleteIcon from '@mui/icons-material/Delete';

const Cart = () => {
  // Mock cart data - will be replaced with Redux store data
  const cartItems = [
    {
      id: 1,
      name: 'Professional Basketball',
      price: 89.99,
      quantity: 2,
      image: 'https://via.placeholder.com/150',
    },
    {
      id: 2,
      name: 'Running Shoes',
      price: 129.99,
      quantity: 1,
      image: 'https://via.placeholder.com/150',
    },
  ];

  const calculateSubtotal = () => {
    return cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  };

  const subtotal = calculateSubtotal();
  const shipping = 10;
  const tax = subtotal * 0.1; // 10% tax
  const total = subtotal + shipping + tax;

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 8 }}>
      <Typography variant="h4" gutterBottom>
        Shopping Cart
      </Typography>

      <Grid container spacing={4} component="div">
        <Grid item xs={12} md={8} component="div">
          {cartItems.map((item) => (
            <Paper
              key={item.id}
              sx={{ p: 2, mb: 2, display: 'flex', alignItems: 'center' }}
            >
              <Box
                component="img"
                src={item.image}
                alt={item.name}
                sx={{ width: 100, height: 100, objectFit: 'cover', mr: 2 }}
              />
              
              <Box sx={{ flexGrow: 1 }}>
                <Typography variant="h6">{item.name}</Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                  Price: ${item.price.toFixed(2)}
                </Typography>
                
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <TextField
                    type="number"
                    size="small"
                    value={item.quantity}
                    InputProps={{ inputProps: { min: 1 } }}
                    sx={{ width: 80 }}
                  />
                  <Button
                    startIcon={<DeleteIcon />}
                    color="error"
                    sx={{ ml: 2 }}
                  >
                    Remove
                  </Button>
                </Box>
              </Box>

              <Typography variant="h6" sx={{ ml: 2 }}>
                ${(item.price * item.quantity).toFixed(2)}
              </Typography>
            </Paper>
          ))}
        </Grid>

        <Grid item xs={12} md={4} component="div">
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6" gutterBottom>
              Order Summary
            </Typography>

            <Box sx={{ my: 2 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography>Subtotal</Typography>
                <Typography>${subtotal.toFixed(2)}</Typography>
              </Box>
              
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography>Shipping</Typography>
                <Typography>${shipping.toFixed(2)}</Typography>
              </Box>
              
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography>Tax</Typography>
                <Typography>${tax.toFixed(2)}</Typography>
              </Box>

              <Divider sx={{ my: 2 }} />
              
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                <Typography variant="h6">Total</Typography>
                <Typography variant="h6">${total.toFixed(2)}</Typography>
              </Box>

              <Button
                variant="contained"
                color="primary"
                fullWidth
                size="large"
                href="/checkout"
              >
                Proceed to Checkout
              </Button>
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
};

export default Cart;
