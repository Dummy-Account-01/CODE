// src/pages/TermsofUsePage.tsx
import React from 'react';
import { Box, Typography, Container, Button, Divider } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import logo from "@/assets/images/Prama-Logo.png";

export default function TermsofUsePage() {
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
            Terms of Use
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>
            Last updated: April 2026
          </Typography>
          
          <Divider sx={{ mb: 4 }} />

          <Typography variant="h6" fontWeight={600} sx={{ mt: 4, mb: 2 }}>
            1. Acceptance of Terms
          </Typography>
          <Typography variant="body1" color="text.secondary" paragraph>
            By accessing and using the Prama portal, you accept and agree to be bound by the terms and provision of this agreement.
          </Typography>

          <Typography variant="h6" fontWeight={600} sx={{ mt: 4, mb: 2 }}>
            2. User Conduct
          </Typography>
          <Typography variant="body1" color="text.secondary" paragraph>
            You agree to use the portal only for lawful purposes. You are prohibited from any use of the portal that would constitute an illegal offense, give rise to liability, or otherwise violate any applicable laws.
          </Typography>

          {/* Add your actual terms content here */}
        </Box>
      </Container>
    </Box>
  );
}