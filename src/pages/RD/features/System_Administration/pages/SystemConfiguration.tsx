// src/pages/RD/features/System_Administration/pages/SystemConfiguration.tsx

import React from "react";
import { Box, Paper, Tabs, Tab } from "@mui/material";
import { useLocation, useNavigate, Outlet } from "react-router-dom";

// ------------------------------------------ Tab Configuration ------------------------------------------
const TAB_CONFIG = [
  { label: "Subscribe Push Config", path: "/systemManage/baseConfig/subscribePushConfig" },
  { label: "Global Config", path: "/systemManage/baseConfig/globalConfig" },
  { label: "Index Config", path: "/systemManage/baseConfig/indexConfig" },
  { label: "Address Config", path: "/systemManage/baseConfig/addressConfig" },
  { label: "Account Config", path: "/systemManage/baseConfig/accountConfig" },
  { label: "Stock Config", path: "/systemManage/baseConfig/stockConfig" },
  { label: "Order Config", path: "/systemManage/baseConfig/orderConfig" },
  { label: "User Center Config", path: "/systemManage/baseConfig/userCenterConfig" },
  { label: "Base Config", path: "/systemManage/baseConfig/contactConfig" },
  { label: "International Config", path: "/systemManage/baseConfig/internationalConfig" },
  { label: "Attribute Config", path: "/systemManage/baseConfig/attributeConfig" },
  { label: "Product Locked Config", path: "/systemManage/baseConfig/productLockedConfig" },
  { label: "Product Config", path: "/systemManage/baseConfig/productConfig" },
];

export default function SystemConfiguration() {
  const location = useLocation();
  const navigate = useNavigate();

  // Find the active tab based on the current URL.
  // If the user navigates to the base parent route, we default the visual highlight to the first tab.
  const currentPath = location.pathname;
  const activeValue = TAB_CONFIG.some((tab) => tab.path === currentPath)
    ? currentPath
    : TAB_CONFIG[0].path;

  // When a user clicks a tab, we navigate to the new URL instead of setting local state
  const handleTabChange = (_: React.SyntheticEvent, newValue: string) => {
    navigate(newValue);
  };

  return (
    <Box sx={{ boxShadow: "0 0 10px rgba(0, 21, 41, 0.08)" }}>
      <Paper elevation={0} sx={{ borderRadius: 1, background: "#fff", overflow: "hidden" }}>
        
        {/* Top Sliding Tabs Section */}
        <Box sx={{ borderBottom: 1, borderColor: "divider", bgcolor: "#fcfcfc" }}>
          <Tabs
            value={activeValue} // MUI Tabs can natively use strings for values!
            onChange={handleTabChange}
            variant="scrollable"
            scrollButtons="auto"
            allowScrollButtonsMobile
            aria-label="system configuration tabs"
            sx={{
              "& .MuiTab-root": { 
                textTransform: "none",
                fontSize: "0.9rem",
                fontWeight: 500,
                color: "#666",
                minWidth: "auto",
                px: 3,
                py: 2
              },
              "& .Mui-selected": {
                color: "#2F75EC",
              },
              "& .MuiTab-root:hover": {
                color: "#2F75EC",
              },
              "& .MuiTabs-indicator": {
                backgroundColor: "#2F75EC",
              }
            }}
          >
            {TAB_CONFIG.map((tab) => (
              <Tab key={tab.path} label={tab.label} value={tab.path} />
            ))}
          </Tabs>
        </Box>

        {/* Dynamic Content Section */}
        <Box sx={{ minHeight: 150 }}>
          {/* Renders the matched child route component */}
          <Outlet /> 
        </Box>

      </Paper>
    </Box>
  );
}