import { Box, CircularProgress } from "@mui/material"

const Loader = () => {
  return (
    <Box sx={{ display: 'flex', height: "80vh", justifyContent:'center', alignItems:'center' }}>
      <CircularProgress />
    </Box>
  )
}

export default Loader