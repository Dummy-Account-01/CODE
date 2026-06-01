// src/components/PageLoader.tsx

import { Box, Typography } from "@mui/material";

export default function PageLoader() {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "100vh",
        // bgcolor: "#25252525", 
      }}
    >
      {/* 3-Arc CSS Loader */}
      <Box
        component="span"
        sx={{
          width: "48px",
          height: "48px",
          borderRadius: "50%",
          display: "inline-block",
          position: "relative",
          border: "3px solid",
          
          // ✨ OUTER ARC: 
          borderColor: "#F6911E #F6911E transparent transparent",
          
          boxSizing: "border-box",
          animation: "rotation 1s linear infinite",
          mb: 2, // Margin bottom to space out the text

          "&::after, &::before": {
            content: "''",
            boxSizing: "border-box",
            position: "absolute",
            left: 0,
            right: 0,
            top: 0,
            bottom: 0,
            margin: "auto",
            border: "3px solid",
            
            // ✨ MIDDLE ARC: 
            borderColor: "transparent transparent #19459D #19459D",
            
            width: "40px",
            height: "40px",
            borderRadius: "50%",
            animation: "rotationBack 0.5s linear infinite",
            transformOrigin: "center center",
          },

          "&::before": {
            width: "32px",
            height: "32px",
            
            // ✨ INNER ARC:
            borderColor: "#17A24A #17A24A transparent transparent",
            
            animation: "rotation 1.5s linear infinite",
          },

          "@keyframes rotation": {
            "0%": { transform: "rotate(0deg)" },
            "100%": { transform: "rotate(360deg)" },
          },

          "@keyframes rotationBack": {
            "0%": { transform: "rotate(0deg)" },
            "100%": { transform: "rotate(-360deg)" },
          },
        }}
      />

      {/* Loading Text */}
      <Typography sx={{ pt: 1, color: "#5F6B7A", fontSize: "0.85rem", fontWeight: 500, letterSpacing: 1.5 }}>
        LOADING...
      </Typography>
    </Box>
  );
}