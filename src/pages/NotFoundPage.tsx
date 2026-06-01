// src/pages/NotFoundPage.tsx

import { Box, Typography, Button, Container } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { keyframes } from "@mui/system";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";

// --- Animations ---
const slideUpFade = keyframes`
  0% { opacity: 0; transform: translateY(30px); }
  100% { opacity: 1; transform: translateY(0); }
`;

const float = keyframes`
  0% { transform: translateY(0px); }
  50% { transform: translateY(-15px); }
  100% { transform: translateY(0px); }
`;

const gradientFlow = keyframes`
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
`;

export default function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        bgcolor: "#F9FBFD", // Consistent portal background
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Abstract Background Glows (Matching your HomePage theme) */}
      <Box
        sx={{
          position: "absolute",
          top: "10%",
          left: "15%",
          width: 500,
          height: 500,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(33, 61, 143, 0.05) 0%, rgba(255,255,255,0) 70%)",
          animation: `${float} 8s ease-in-out infinite`,
          zIndex: 0,
        }}
      />
      <Box
        sx={{
          position: "absolute",
          bottom: "10%",
          right: "15%",
          width: 400,
          height: 400,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(23, 162, 74, 0.04) 0%, rgba(255,255,255,0) 70%)",
          animation: `${float} 6s ease-in-out infinite reverse`,
          zIndex: 0,
        }}
      />

      <Container maxWidth="sm" sx={{ position: "relative", zIndex: 1, textAlign: "center" }}>
        
        {/* Animated 404 Text */}
        <Box sx={{ animation: `${slideUpFade} 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards` }}>
          <Typography
            variant="h1"
            sx={{
              fontSize: { xs: "8rem", md: "12rem" },
              fontWeight: 900,
              lineHeight: 1,
              letterSpacing: "-0.05em",
              background: "linear-gradient(90deg, #19459D 0%, #4A6BCC 50%, #19459D 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundSize: "200% auto",
              animation: `${gradientFlow} 5s linear infinite, ${float} 6s ease-in-out infinite`,
              mb: 2,
            }}
          >
            404
          </Typography>
        </Box>

        {/* Heading */}
        <Typography
          variant="h4"
          sx={{
            fontWeight: 800,
            color: "#111827",
            mb: 2,
            opacity: 0,
            animation: `${slideUpFade} 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.2s forwards`,
          }}
        >
          Oops! Page Not Found
        </Typography>

        {/* Subtext */}
        <Typography
          variant="body1"
          sx={{
            color: "#6b7280",
            mb: 5,
            fontSize: "1.1rem",
            opacity: 0,
            animation: `${slideUpFade} 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.3s forwards`,
          }}
        >
          The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
        </Typography>

        {/* Call to Action Button */}
        <Box sx={{ opacity: 0, animation: `${slideUpFade} 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.4s forwards` }}>
          <Button
            variant="contained"
            size="large"
            startIcon={<HomeOutlinedIcon />}
            onClick={() => {
              localStorage.removeItem("header-title");
              navigate("/");
            }}
            sx={{
              bgcolor: "#19459D",
              px: 4,
              py: 1.5,
              fontSize: "1rem",
              fontWeight: 600,
              borderRadius: 2,
              textTransform: "none",
              boxShadow: "0px 4px 14px rgba(25, 69, 157, 0.25)",
              transition: "transform 0.2s",
              "&:hover": {
                bgcolor: "#12347A",
                transform: "translateY(-2px)",
                boxShadow: "0px 6px 20px rgba(25, 69, 157, 0.35)",
              },
            }}
          >
            Back to Home
          </Button>
        </Box>
      </Container>
    </Box>
  );
}