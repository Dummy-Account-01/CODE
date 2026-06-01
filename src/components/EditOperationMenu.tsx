// src/components/EditOperationMenu.tsx

import React, { useState } from "react";
import { Menu, MenuItem } from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { styled } from "@mui/material/styles";

// Export the OperationButton so other tables can use it for standalone actions (like 'KYC' or 'Detail')
export const OperationButton = styled("button")({
  margin: "5px",
  padding: "3px 10px",
  color: "#19459d",
  background: "transparent",
  border: "1px solid #19459d",
  outline: "none",
  borderRadius: "7px",
  cursor: "pointer",
  transition: "all 0.2s ease",
  display: "inline-flex",
  alignItems: "flex-end",
  justifyContent: "space-evenly",
  
  "&:hover": {
    color: "#fff",
    background: "#19459d",
  },
});

// Define the interface for the menu props
export interface EditOperationMenuProps {
  options: string[];
  onOptionSelect?: (option: string) => void; 
}

// Export the main Menu component
export default function EditOperationMenu({ options, onOptionSelect }: EditOperationMenuProps) {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleAction = (action: string) => {
    if (onOptionSelect) onOptionSelect(action);
    handleClose();
  };

  return (
    <>
      <OperationButton onClick={handleClick}>
        Edit <ExpandMoreIcon sx={{ ml: 1, fontSize: 15 }} />
      </OperationButton>

      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        MenuListProps={{ "aria-labelledby": "edit-button" }}
        sx={{
          "& .MuiPaper-root": {
            borderRadius: 2,
            boxShadow: "0px 4px 10px rgba(0,0,0,0.1)",
            minWidth: 150,
            marginTop: 1,
          },
        }}
      >
        {options.map((option) => (
          <MenuItem
            key={option}
            onClick={() => handleAction(option)}
            sx={{ fontSize: "0.875rem" }}
          >
            {option}
          </MenuItem>
        ))}
      </Menu>
    </>
  );
}