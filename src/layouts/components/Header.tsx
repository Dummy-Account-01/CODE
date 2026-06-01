// src/layouts/components/Header.tsx

import React, { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Typography,
  Popper,
  Paper,
  MenuItem,
  IconButton,
  useTheme,
} from "@mui/material";

import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import LogoutOutlinedIcon from "@mui/icons-material/LogoutOutlined";
import MenuCollapseIcon from "@/assets/icons/Side Bar Close Icon.svg?react";
import MenuExpandIcon from "@/assets/icons/Side Bar Open Icon.svg?react";

import { useAppDispatch } from "@/store/hooks";
import { clearUser } from "@/store/slices/authSlice";
import {  useLogoutMutation  } from "@/store/api/authApi";

interface HeaderProps {
  collapsed: boolean;
  toggleSidebar: () => void;
  title: string;
  setTitle: React.Dispatch<React.SetStateAction<string>>;
}

export default function Header({ collapsed, toggleSidebar, title, setTitle }: HeaderProps) {
  const theme = useTheme();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [logout] = useLogoutMutation();

  // User Menu State
  const hoverTimerRef = useRef<number | null>(null);
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const user = localStorage.getItem('userName');

  const onUserEnter = (e: React.MouseEvent<HTMLElement>) => {
    if (hoverTimerRef.current) window.clearTimeout(hoverTimerRef.current);
    setAnchorEl(e.currentTarget);
    setMenuOpen(true);
  };

  const onUserLeave = () => {
    hoverTimerRef.current = window.setTimeout(() => {
      setMenuOpen(false);
      setAnchorEl(null);
    }, 150);
  };

  const handleLogout = async () => {
     const accessToken = localStorage.getItem('accessToken');
     const refreshToken = localStorage.getItem('refreshToken');

    try {
      if (!accessToken || !refreshToken) {
        console.error("Missing tokens");
        return;
      }
      await logout({ accessToken, refreshToken }).unwrap();
    } catch (error) {
      console.error("Logout API call failed", error);
    } finally {
      // localStorage.removeItem("accessToken");
      // localStorage.removeItem("refreshToken");
      // localStorage.removeItem("userName");
      localStorage.clear();
      dispatch(clearUser());
      window.location.href = "/login";
    }
  };

  return (
    <Box
      sx={{
        height: 65, px: 2, bgcolor: "#213D8F", display: "flex", alignItems: "center", justifyContent: "space-between",
        borderBottom: `1px solid ${theme.palette.divider}`, boxShadow: "0 1px 4px rgba(255, 255, 255, 0.08)",
        zIndex: 10, position: "sticky", top: 0,
      }}
    >
      {/* LEFT: MENU TOGGLE + TITLE */}
      <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
        <IconButton size="medium" onClick={toggleSidebar}>
          {collapsed ? <MenuExpandIcon width={19} height={19} color="#ffffff" /> : <MenuCollapseIcon width={19} height={19} color="#ffff" />}
        </IconButton>

        <Typography fontSize={14} fontWeight={400}>
          <Box component="span" sx={{ cursor: "pointer", color: "#ffff", "&:hover": { textDecoration: "underline", color: "#2F75EC" } }}
            onClick={() => { navigate("/"); setTitle("Home"); }}
          >
            Home
          </Box>
          {title !== "Home" && <span style={{ color: "#ffffff" }}>{title.replace("Home", "")}</span>}
        </Typography>
      </Box>

      {/* RIGHT: USER INFO */}
      <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, fontSize: 14, color: "#5F6B7A" }}>
        <Box onMouseEnter={onUserEnter} onMouseLeave={onUserLeave} sx={{ display: "flex", alignItems: "center", gap: 0.5, color: "#ffff", cursor: "pointer", "&:hover": { color: "#2F75EC" } }}>
          <Typography fontSize={14} fontWeight={500}>{user}</Typography>
          <ExpandMoreIcon sx={{ fontSize: 18, marginTop: 0.5 }} />
        </Box>
        <Box sx={{ width: "2px", height: 15, bgcolor: "#D9D9D9", mx: 0.5 }} />
        <Typography sx={{ fontSize: 14, color: "#2F75EC", cursor: "pointer", "&:hover": { textDecoration: "underline" } }}>
          Chat System
        </Typography>
      </Box>

      {/* POPOVER MENU */}
      <Popper open={menuOpen} anchorEl={anchorEl} placement="bottom-end" modifiers={[{ name: "offset", options: { offset: [70, 25] } }]}>
        <Paper elevation={4} onMouseEnter={() => { if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current); }} onMouseLeave={onUserLeave} sx={{ minWidth: 160, borderRadius: 1, py: 0.5, boxShadow: "0px 4px 16px rgba(0,0,0,0.12)" }}>
          <MenuItem onClick={handleLogout} sx={{ fontSize: 14, fontWeight: 500, px: 2, py: 1, gap: 1.2, "&:hover": { color: "#FF2C2C", bgcolor: "rgba(0,0,0,0.04)" } }}>
            <LogoutOutlinedIcon fontSize="small" />
            Logout
          </MenuItem>
        </Paper>
      </Popper>
    </Box>
  );
}