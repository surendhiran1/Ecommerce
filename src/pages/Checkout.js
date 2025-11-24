import React, { useState } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';

const containerStyles = {
  p: { xs: 2, md: 4 },
  maxWidth: 650,
  mx: 'auto',
  backgroundColor: '#fff',
  borderRadius: 3,
  boxShadow: '0 8px 20px rgba(0,0,0,0.12)',
  mt: 5,
  mb: 8,
};

const thankYouBoxStyles = {
  p: 3,
  maxWidth: 600,
  mx: 'auto',
  textAlign: 'center',
  backgroundColor: '#e3f2fd',
  borderRadius: 3,
  boxShadow: '0 6px 16px rgba(25, 118, 210, 0.3)',
  mt: 8,
};

const formBoxStyles = {
  display: 'flex',
  flexDirection: 'column',
  gap: 3,
};

const buttonStyles = {
  mt: 2,
  borderRadius: 3,
  fontWeight: 600,
  boxShadow: '0 4px 8px rgba(25, 118, 210, 0.25)',
  '&:hover': {
    boxShadow: '0 6px 14px rgba(25, 118, 210, 0.4)',
  },
};

export default function Checkout() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobile: '',
    address: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // No backend, so just simulate success
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <Box sx={thankYouBoxStyles}>
        <Typography variant="h4" gutterBottom>
          Thank you for your order!
        </Typography>
        <Typography>Your order has been placed successfully.</Typography>
      </Box>
    );
  }

  return (
    <Box sx={containerStyles}>
      <Typography variant="h4" gutterBottom>
        Checkout
      </Typography>
      <Box component="form" onSubmit={handleSubmit} sx={formBoxStyles}>
        <TextField
          label="Name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
        />
        <TextField
          label="Email"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          required
        />
        <TextField
          label="Mobile"
          name="mobile"
          value={formData.mobile}
          onChange={handleChange}
          required
        />
        <TextField
          label="Address"
          name="address"
          multiline
          minRows={3}
          value={formData.address}
          onChange={handleChange}
          required
        />
        <Button type="submit" variant="contained" sx={buttonStyles}>
          Place Order
        </Button>
      </Box>
    </Box>
  );
}
