import React, { useState } from 'react';
import {
  Container,
  Typography,
  Paper,
  TextField,
  Button,
  Stepper,
  Step,
  StepLabel,
  Box,
  Radio,
  RadioGroup,
  FormControlLabel,
  FormControl,
  FormLabel,
} from '@mui/material';
import { Grid } from '../components/Grid';

const steps = ['Shipping Address', 'Payment Method', 'Review Order'];

const Checkout = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [shippingInfo, setShippingInfo] = useState({
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    email: '',
    phone: '',
  });

  const handleNext = () => {
    setActiveStep((prevStep) => prevStep + 1);
  };

  const handleBack = () => {
    setActiveStep((prevStep) => prevStep - 1);
  };

  const handleShippingInfoChange = (field: keyof typeof shippingInfo) => (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setShippingInfo({
      ...shippingInfo,
      [field]: event.target.value,
    });
  };

  const ShippingForm = () => (
    <Grid container spacing={3}>
      <Grid item xs={12} sm={6}>
        <TextField
          required
          fullWidth
          label="First Name"
          value={shippingInfo.firstName}
          onChange={handleShippingInfoChange('firstName')}
        />
      </Grid>
      <Grid item xs={12} sm={6}>
        <TextField
          required
          fullWidth
          label="Last Name"
          value={shippingInfo.lastName}
          onChange={handleShippingInfoChange('lastName')}
        />
      </Grid>
      <Grid item xs={12}>
        <TextField
          required
          fullWidth
          label="Address"
          value={shippingInfo.address}
          onChange={handleShippingInfoChange('address')}
        />
      </Grid>
      <Grid item xs={12} sm={6}>
        <TextField
          required
          fullWidth
          label="City"
          value={shippingInfo.city}
          onChange={handleShippingInfoChange('city')}
        />
      </Grid>
      <Grid item xs={12} sm={6}>
        <TextField
          required
          fullWidth
          label="State/Province"
          value={shippingInfo.state}
          onChange={handleShippingInfoChange('state')}
        />
      </Grid>
      <Grid item xs={12} sm={6}>
        <TextField
          required
          fullWidth
          label="ZIP / Postal code"
          value={shippingInfo.zipCode}
          onChange={handleShippingInfoChange('zipCode')}
        />
      </Grid>
      <Grid item xs={12} sm={6}>
        <TextField
          required
          fullWidth
          label="Phone Number"
          value={shippingInfo.phone}
          onChange={handleShippingInfoChange('phone')}
        />
      </Grid>
      <Grid item xs={12}>
        <TextField
          required
          fullWidth
          label="Email"
          type="email"
          value={shippingInfo.email}
          onChange={handleShippingInfoChange('email')}
        />
      </Grid>
    </Grid>
  );

  const PaymentForm = () => (
    <Grid container spacing={3}>
      <Grid item xs={12}>
        <FormControl component="fieldset">
          <FormLabel component="legend">Payment Method</FormLabel>
          <RadioGroup defaultValue="credit">
            <FormControlLabel
              value="credit"
              control={<Radio />}
              label="Credit Card"
            />
            <FormControlLabel
              value="debit"
              control={<Radio />}
              label="Debit Card"
            />
            <FormControlLabel
              value="paypal"
              control={<Radio />}
              label="PayPal"
            />
          </RadioGroup>
        </FormControl>
      </Grid>
      <Grid item xs={12}>
        <TextField
          required
          fullWidth
          label="Card Number"
          placeholder="1234 5678 9012 3456"
        />
      </Grid>
      <Grid item xs={12} sm={6}>
        <TextField
          required
          fullWidth
          label="Expiry Date"
          placeholder="MM/YY"
        />
      </Grid>
      <Grid item xs={12} sm={6}>
        <TextField
          required
          fullWidth
          label="CVV"
          placeholder="123"
        />
      </Grid>
    </Grid>
  );

  const OrderReview = () => (
    <Grid container spacing={2}>
      <Grid item xs={12}>
        <Typography variant="h6" gutterBottom>
          Order Summary
        </Typography>
        {/* Order details will come from cart state */}
        <Box sx={{ mb: 2 }}>
          <Typography>2x Professional Basketball - $179.98</Typography>
          <Typography>1x Running Shoes - $129.99</Typography>
        </Box>
        <Box sx={{ mb: 2 }}>
          <Typography><strong>Subtotal:</strong> $309.97</Typography>
          <Typography><strong>Shipping:</strong> $10.00</Typography>
          <Typography><strong>Tax:</strong> $31.00</Typography>
          <Typography variant="h6"><strong>Total:</strong> $350.97</Typography>
        </Box>
      </Grid>
      <Grid item xs={12}>
        <Typography variant="h6" gutterBottom>
          Shipping Address
        </Typography>
        <Typography>
          {shippingInfo.firstName} {shippingInfo.lastName}
        </Typography>
        <Typography>{shippingInfo.address}</Typography>
        <Typography>
          {shippingInfo.city}, {shippingInfo.state} {shippingInfo.zipCode}
        </Typography>
        <Typography>{shippingInfo.email}</Typography>
        <Typography>{shippingInfo.phone}</Typography>
      </Grid>
    </Grid>
  );

  const getStepContent = (step: number) => {
    switch (step) {
      case 0:
        return <ShippingForm />;
      case 1:
        return <PaymentForm />;
      case 2:
        return <OrderReview />;
      default:
        return 'Unknown step';
    }
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 8 }}>
      <Paper sx={{ p: 3 }}>
        <Typography component="h1" variant="h4" align="center" gutterBottom>
          Checkout
        </Typography>
        
        <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
          {steps.map((label) => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>

        {activeStep === steps.length ? (
          <React.Fragment>
            <Typography variant="h5" gutterBottom>
              Thank you for your order.
            </Typography>
            <Typography variant="subtitle1">
              Your order number is #2001539. We have emailed your order
              confirmation, and will send you an update when your order has
              shipped.
            </Typography>
          </React.Fragment>
        ) : (
          <React.Fragment>
            {getStepContent(activeStep)}
            <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 3 }}>
              {activeStep !== 0 && (
                <Button onClick={handleBack} sx={{ mr: 1 }}>
                  Back
                </Button>
              )}
              <Button
                variant="contained"
                color="primary"
                onClick={handleNext}
              >
                {activeStep === steps.length - 1 ? 'Place Order' : 'Next'}
              </Button>
            </Box>
          </React.Fragment>
        )}
      </Paper>
    </Container>
  );
};

export default Checkout;
