import { NoDataImg } from "@/assets/assets";
import { Box, Typography } from "@mui/material";

export default function NoDataDesign() {
  return (
    <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", width: "100%", py: 2 }}>
      <img width={50} src={NoDataImg} alt="no data" />
      <Typography variant="body2" color="#8C8C8C" sx={{ mt: 1, fontWeight: 500 }}>
        No Data
      </Typography>
    </Box>
  );
}