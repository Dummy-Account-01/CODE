// src/pages/PrivacyPolicyPage.tsx
import React from 'react';
import { Box, Typography, Container, Button, Divider } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import logo from "@/assets/images/Prama-Logo.png";

export default function PrivacyPolicyPage() {
  const navigate = useNavigate();

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#F9FBFD', py: 6 }}>
      <Container maxWidth="md">
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 6 }}>
          <img src={logo} alt="Prama Logo" style={{ height: 40 }} />
          <Button 
            startIcon={<ArrowBackIcon />} 
            onClick={() => navigate(-1)}
            sx={{ textTransform: 'none', color: 'text.secondary' }}
          >
            Back to Login
          </Button>
        </Box>

        <Box sx={{ bgcolor: '#fff', p: { xs: 4, md: 6 }, borderRadius: 2, border: '1px solid #E1E4E8', boxShadow: '0px 4px 20px rgba(0, 0, 0, 0.02)' }}>
          <Typography variant="h4" fontWeight={700} color="#111827" gutterBottom>
            Privacy Policy
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>
            Last updated: April 2026
          </Typography>
          
          <Divider sx={{ mb: 4 }} />

          <Typography variant="h6" fontWeight={600} sx={{ mt: 4, mb: 2 }}>
            1. Information We Collect
          </Typography>
          <Typography variant="body1" color="text.secondary" paragraph>
            We collect information to provide better services to all our users. This includes basic information like your name and email address, as well as data regarding your usage of the portal.
          </Typography>

          <Typography variant="h6" fontWeight={600} sx={{ mt: 4, mb: 2 }}>
            2. How We Use Information
          </Typography>
          <Typography variant="body1" color="text.secondary" paragraph>
            The information we collect is used to maintain, protect, and improve our services, as well as to develop new ones. We also use this information to offer you tailored content.
          </Typography>

          {/* Add your actual privacy policy content here */}
        </Box>
      </Container>
    </Box>
  );
}