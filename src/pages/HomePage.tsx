import { useState, useEffect } from "react";
import { Box, Typography, Paper, Chip } from "@mui/material";
import { keyframes } from "@mui/system";
import CalendarTodayOutlinedIcon from '@mui/icons-material/CalendarTodayOutlined';
import bgImg from "@/assets/images/bgImg2.jpg";

// --- Animations ---
// 1. Smooth slide up and fade in for the entrance
const slideUpFade = keyframes`
  0% { opacity: 0; transform: translateY(20px); }
  100% { opacity: 1; transform: translateY(0); }
`;

const fadeIn = keyframes`
  0% { opacity: 0; transform: scale(10); }
  100% { opacity: 0.6; transform: scale(1); }
`;

// 2. Gentle continuous floating effect
const float = keyframes`
  0% { transform: translateY(0px); }
  50% { transform: translateY(-8px); }
  100% { transform: translateY(0px); }
`;

// 3. Shimmering gradient flow for the highlighted text
const gradientFlow = keyframes`
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
`;


export default function HomePage() {
  const user = localStorage.getItem('userName');
  const [currentDate, setCurrentDate] = useState("");

  // Get today's formatted date
  useEffect(() => {
    const options: Intl.DateTimeFormatOptions = { 
      weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' 
    };
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCurrentDate(new Date().toLocaleDateString(undefined, options));
  }, []);

  return (
    <Box sx={{ pb: 4, height: "100%", display: "flex", flexDirection: "column" }}>
      <Paper
        elevation={0}
        sx={{
          position: "relative",
          overflow: "hidden",
          borderRadius: 2,
          p: { xs: 4, md: 6 },
          minHeight: 280,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          bgcolor: "#ffffff",
          border: "1px solid #e8e8e8",
          boxShadow: "0px 8px 32px rgba(0, 21, 41, 0.03)", // Extremely soft shadow
          // Entrance animation for the whole card
          animation: `${slideUpFade} 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards`,
        }}
      >
        {/* --- Light & Elegant Background Accents --- */}
        <Box
          sx={{
            position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              backgroundImage: `url(${bgImg})`, 
              animation: `${fadeIn} 1s cubic-bezier(0.16, 1, 0.3, 1) forwards`,
              backgroundSize: 'cover',
              backgroundRepeat: 'no-repeat',
              backgroundPosition: 'center',
              opacity: 0.6, // Only image opacity
              zIndex: -1, // Put it behind content
          }}
        />

        {/* Abstract Floating Glow in the corner */}
        <Box
          sx={{
            position: "absolute",
            top: -100,
            right: -50,
            width: 400,
            height: 400,
            borderRadius: "50%",
            // Radial blur using your theme's Prama Blue with very low opacity
            background: "radial-gradient(circle, rgba(33, 61, 143, 0.04) 0%, rgba(255,255,255,0) 70%)",
            animation: `${float} 6s ease-in-out infinite`,
            zIndex: 0,
          }}
        />
        
        {/* --- Main Content (Staggered Entrance) --- */}
        <Box sx={{ position: "relative", zIndex: 1, maxWidth: 800 }}>
          
          {/* Element 1: Animated Date Pill (Delays by 0.1s) */}
          <Box sx={{ animation: `${slideUpFade} 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.1s forwards`, opacity: 0 }}>
            <Chip 
              icon={<CalendarTodayOutlinedIcon sx={{ fontSize: "16px !important", color: "#213D8F" }} />} 
              label={currentDate}
              sx={{ 
                bgcolor: "rgba(33, 61, 143, 0.06)", 
                color: "#213D8F", 
                fontWeight: 600,
                mb: 3,
                px: 1,
                border: "1px solid rgba(33, 61, 143, 0.1)"
              }} 
            />
          </Box>

          {/* Element 2: Greeting Text (Delays by 0.2s) */}
          <Typography
            variant="h3"
            sx={{
              fontWeight: 800,
              color: "#111827", // Very dark, elegant grey
              mb: 2,
              fontSize: { xs: "2rem", md: "2.75rem" },
              letterSpacing: "-0.02em",
              animation: `${slideUpFade} 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.2s forwards`,
              opacity: 0,
            }}
          >
            Welcome back,{" "}
            {/* The user's name has a flowing blue-to-light-blue gradient text effect */}
            <Box 
              component="span" 
              sx={{ 
                background: "linear-gradient(90deg, #213D8F 0%, #4A6BCC 50%, #213D8F 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundSize: "200% auto",
                animation: `${gradientFlow} 5s linear infinite`,
              }}
            >
              {user}
            </Box>
          </Typography>
          
          {/* Element 3: Sub-greeting (Delays by 0.3s) */}
          <Typography
            variant="h6"
            sx={{
              fontWeight: 400,
              color: "#6b7280", // Soft, legible grey
              fontSize: { xs: "1rem", md: "1.15rem" },
              lineHeight: 1.6,
              animation: `${slideUpFade} 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.3s forwards`,
              opacity: 0,
            }}
          >
            Wish you a pleasant day!
          </Typography>

        </Box>
      </Paper>
    </Box>
  );
}