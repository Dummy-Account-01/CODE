// src/pages/RD/features/System_Administration/components/SubscribePushConfig.tsx

import { useState } from "react";
import { Box, Typography, TextField, Button } from "@mui/material";

export default function SubscribePushConfig() {
  // State for the input value (defaulting to 30 as shown in the image)
  const [minutes, setMinutes] = useState<number | string>(30);

  // Submit handler
  const handleSubmit = () => {
    console.log("Submitting Subscribe Push Config:", { minutes });
    // TODO: Add your RTK Query mutation or API call here 
  };

  return (
    <Box sx={{ p: 4 }}>
      
      {/* Inline Form Row */}
      <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 5 }}>
        
        <Typography sx={{ color: "#555", fontSize: "0.95rem" }}>
          Send Message
        </Typography>
        
        <TextField
          size="small"
          type="number"
          value={minutes}
          onChange={(e) => setMinutes(e.target.value)}
          sx={{ 
            width: 140, // Keeps the input box relatively small
            "& .MuiInputBase-root": { bgcolor: "#fff" } 
          }}
        />
        
        <Typography sx={{ color: "#555", fontSize: "0.95rem" }}>
          Minutes before Preview Start Time after Subscription
        </Typography>

      </Box>

      {/* Submit Button */}
      <Button
        variant="contained"
        onClick={handleSubmit}
        sx={{
          px: 4,
          py: 0.8,
          textTransform: "none",
          fontSize: "0.9rem",
          boxShadow: "none",
        }}
      >
        Submit
      </Button>
      
    </Box>
  );
}