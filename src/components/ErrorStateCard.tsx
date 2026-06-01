// src/components/ErrorStateCard.tsx

import { Box, Typography, Button, Paper } from "@mui/material";
import { keyframes } from "@mui/system";
import CloudOffOutlinedIcon from "@mui/icons-material/CloudOffOutlined";
import RefreshOutlinedIcon from "@mui/icons-material/RefreshOutlined";

// --- Animations ---
const slideUpFade = keyframes`
  0% { opacity: 0; transform: translateY(20px); }
  100% { opacity: 1; transform: translateY(0); }
`;

export interface ErrorStateCardProps {
  title?: string;
  message?: string;
  onRetry?: () => void;
  minHeight?: number | string;
}

export default function ErrorStateCard({
  title = "Something went wrong!",
  message = "We encountered an unexpected issue while fetching this information.",
  onRetry,
  minHeight = 300,
}: ErrorStateCardProps) {
  return (
    <Paper
      elevation={0}
      sx={{
        width: "100%",
        minHeight,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        p: { xs: 3, md: 5 },
        borderRadius: 2,
        border: "1px solid #E1E4E8",
        bgcolor: "#ffffff",
        position: "relative",
        overflow: "hidden",
        boxShadow: "0px 4px 20px rgba(0, 21, 41, 0.02)",
        animation: `${slideUpFade} 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards`,
      }}
    >
      {/* Subtle Background Glow (Soft Red/Orange for Error context) */}
      <Box
        sx={{
          position: "absolute",
          top: -50,
          right: -50,
          width: 250,
          height: 250,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(211, 47, 47, 0.04) 0%, rgba(255,255,255,0) 70%)",
          zIndex: 0,
        }}
      />

      <Box sx={{ position: "relative", zIndex: 1, textAlign: "center", maxWidth: 450 }}>
        {/* Icon Container */}
        <Box 
          sx={{ 
            mb: 2, 
            display: "inline-flex", 
            p: 2, 
            borderRadius: "50%", 
            bgcolor: "rgba(211, 47, 47, 0.05)",
            color: "#d32f2f"
          }}
        >
          <CloudOffOutlinedIcon sx={{ fontSize: 42 }} />
        </Box>

        <Typography variant="h6" fontWeight={700} color="#111827" sx={{ mb: 1 }}>
          {title}
        </Typography>
        
        <Typography variant="body2" color="text.secondary" sx={{ mb: 4, lineHeight: 1.6 }}>
          {message}
        </Typography>

        {/* Conditional Retry Button using your Prama Blue */}
        {onRetry && (
          <Button
            variant="outlined"
            startIcon={<RefreshOutlinedIcon />}
            onClick={onRetry}
            sx={{
              color: "#19459D",
              borderColor: "#19459D",
              textTransform: "none",
              fontWeight: 600,
              px: 4,
              py: 1,
              borderRadius: 1.5,
              "&:hover": {
                bgcolor: "rgba(25, 69, 157, 0.04)",
                borderColor: "#12347A",
              }
            }}
          >
            Try Again
          </Button>
        )}
      </Box>
    </Paper>
  );
}