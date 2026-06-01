import { useState } from "react";
import {
  Box,
  Pagination,
  PaginationItem,
  Select,
  MenuItem,
  Typography,
  type SelectChangeEvent,
} from "@mui/material";

export interface CustomPaginationProps {
  count: number;
  page: number;
  displayCount:boolean;
  rowsPerPage: number;
  onPageChange: (newPage: number) => void;
  onRowsPerPageChange: (event: SelectChangeEvent<number>) => void;
}

export default function CustomPagination({
  count,
  page,
  displayCount=true,
  rowsPerPage,
  onPageChange,
  onRowsPerPageChange,
}: CustomPaginationProps) {
  const pageCount = Math.ceil(count / rowsPerPage);
  const [goToPage, setGoToPage] = useState("");

  const handleGoToSubmit = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      const pageNumber = parseInt(goToPage, 10);
      if (!isNaN(pageNumber) && pageNumber >= 1 && pageNumber <= pageCount) {
        onPageChange(pageNumber - 1);
        setGoToPage("");
      }
    }
  };

  return (
    <Box sx={{ display: "flex", alignItems: "center", justifyContent: "flex-end", padding: 2, gap: 2, flexWrap: "wrap" }}>
     {displayCount ? <Typography  variant="body2" color="textSecondary" sx={{ mr: "auto" }}>
        Total {count} items
      </Typography> : <></>}

      <Pagination
        count={pageCount}
        page={page + 1}
        onChange={(_, value) => onPageChange(value - 1)}
        shape="rounded"
        variant="outlined"
        color="primary"
        renderItem={(item) => (
          <PaginationItem
            {...item}
            sx={{
              borderRadius: 1, borderColor: "#d9d9d9",
              "&.Mui-selected": { backgroundColor: "#fff", borderColor: "#297ece", color: "#297ece", "&:hover": { backgroundColor: "#e6f7ff" } },
            }}
          />
        )}
      />

      <Select value={rowsPerPage} onChange={onRowsPerPageChange} size="small" displayEmpty sx={{ height: 32, "& .MuiSelect-select": { py: 0.5, fontSize: "0.875rem" }, "& fieldset": { borderColor: "#d9d9d9" } }}>
        {[10, 25, 50, 100].map((opt) => (
          <MenuItem key={opt} value={opt} sx={{ fontSize: "0.875rem" }}>
            {opt} / page
          </MenuItem>
        ))}
      </Select>

      <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
        <Typography variant="body2" color="textSecondary">Go to</Typography>
        <input
          value={goToPage}
          onChange={(e) => setGoToPage(e.target.value)}
          onKeyDown={handleGoToSubmit}
          style={{ width: 50, height: 32, textAlign: "center", fontSize: "0.875rem", border: "1px solid #d9d9d9", borderRadius: 4, outline: "none" }}
        />
      </Box>
    </Box>
  );
}