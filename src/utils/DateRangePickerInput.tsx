// src\utils\DateRangePickerInput.tsx

import { TextField, Popover, Box } from "@mui/material";
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import type { Dayjs } from "dayjs";
import { useState } from "react";

// ------------------------------------ Helper: Date Range Input ------------------------------------
const DateRangePickerInput = ({
  value,
  onChange,
  labelText 
}: {
  value: string | number;
  onChange: (formattedString: string) => void;
  labelText?: string;
}) => {
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const [dates, setDates] = useState<[Dayjs | null, Dayjs | null]>([null, null]);

  const handleClose = () => setAnchorEl(null);

  return (
    <>
      <TextField
        fullWidth
        size="small"
        value={value}
        onClick={(e) => setAnchorEl(e.currentTarget)}
        label={labelText || "Start Time ~ End Time"}
        InputProps={{
          readOnly: true,
          // Add the calendar icon at the end like the design
          endAdornment: (
            <span style={{ color: "#999", fontSize: "1.2rem", cursor: "pointer" }}><CalendarMonthIcon/></span>
          ),
        }}
        sx={{ 
            "& .MuiInputBase-root": { cursor: "pointer" },
            "& input": { cursor: "pointer" } 
        }}
      />
      <Popover
        open={Boolean(anchorEl)}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
      >
        <Box sx={{ p: 2, display: "flex", gap: 2, bgcolor: "#fff" }}>
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <DatePicker
              label="Start Date"
              value={dates[0]}
              onChange={(newValue) => setDates([newValue, dates[1]])}
              slotProps={{ textField: { size: "small" } }}
            />
            <DatePicker
              label="End Date"
              value={dates[1]}
              onChange={(newValue) => {
                setDates([dates[0], newValue]);
                // Automatically close and update parent when End Date is selected
                if (dates[0] && newValue) {
                  onChange(`${dates[0].format("YYYY-MM-DD")} ~ ${newValue.format("YYYY-MM-DD")}`);
                  handleClose();
                }
              }}
              slotProps={{ textField: { size: "small" } }}
            />
          </LocalizationProvider>
        </Box>
      </Popover>
    </>
  );
};

export default DateRangePickerInput;