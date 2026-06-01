import { Box, TextField, Typography } from "@mui/material";

export interface BigDateRangeInputProps {
  startName: string;
  endName: string;
  startValue: unknown;
  endValue: unknown;
  onChange: (name: string, value: string) => void;
}

export default function BigDateRangeInput({
  startName,
  endName,
  startValue,
  endValue,
  onChange,
}: BigDateRangeInputProps) {
  return (
    <Box sx={{ display: "flex", alignItems: "center", gap: 1, border: "1px solid #ccc", borderRadius: 1, px: 1, bgcolor: "#fff" }}>
      <TextField
        type="date"
        variant="standard"
        InputProps={{ disableUnderline: true }}
        value={(startValue as string) || ""}
        onChange={(e) => onChange(startName, e.target.value)}
      />
      <Typography color="text.secondary">~</Typography>
      <TextField
        type="date"
        variant="standard"
        InputProps={{ disableUnderline: true }}
        value={(endValue as string) || ""}
        onChange={(e) => onChange(endName, e.target.value)}
      />
    </Box>
  );
}