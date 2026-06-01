// src/pages/RD/features/Report/components/SellInInfoPanel.tsx

import { Box, Grid, Paper, Typography, Tooltip } from "@mui/material";
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import LockIcon from '@mui/icons-material/Lock';
import SavingsIcon from '@mui/icons-material/Savings';
import BlockIcon from '@mui/icons-material/Block';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';

// --- Configuration for the 4 Top Cards ---
const INFO_CARDS = [
  { 
    id: 1, 
    label: "Available MOP Purchase AMT", 
    amount: "₹ 917771276.72", 
    color: "#1BCC83", // Green
    icon: <AccountBalanceWalletIcon fontSize="small" /> 
  },
  { 
    id: 2, 
    label: "Open MOP Selling AMT", 
    amount: "₹ 682345.90", 
    color: "#F39E3A", // Orange
    icon: <LockIcon fontSize="small" /> 
  },
  { 
    id: 3, 
    label: "Total MOP Purchase AMT", 
    amount: "₹ 918453622.62", 
    color: "#6384F9", // Blue
    icon: <SavingsIcon fontSize="small" /> 
  },
  { 
    id: 4, 
    label: "Ineligible Sell-out AMT", 
    amount: "₹ 3684080.00", 
    color: "#9CA3AF", // Gray
    icon: <BlockIcon fontSize="small" /> 
  },
];

// --- Math Helpers for Dynamic SVG Arcs ---
const polarToCartesian = (cx: number, cy: number, r: number, angleDeg: number) => {
  const angleRad = (angleDeg * Math.PI) / 180.0;
  return {
    x: cx + r * Math.cos(angleRad),
    y: cy - r * Math.sin(angleRad)
  };
};

const describeArc = (cx: number, cy: number, r: number, startPercent: number, endPercent: number, max: number) => {
  // SVG sweeps from 180deg (Left/0%) to 0deg (Right/100%)
  const startAngle = 180 - (startPercent / max) * 180;
  const endAngle = 180 - (endPercent / max) * 180;
  
  const start = polarToCartesian(cx, cy, r, startAngle);
  const end = polarToCartesian(cx, cy, r, endAngle);

  // A = elliptical arc command
  return `M ${start.x} ${start.y} A ${r} ${r} 0 0 1 ${end.x} ${end.y}`;
};

// --- Highly Customizable Health Gauge Component ---
interface HealthGaugeProps {
  value: number;
  max?: number;
  threshold1?: number;
  threshold2?: number;
}

const HealthGauge = ({ value, max = 100, threshold1 = 80, threshold2 = 90 }: HealthGaugeProps) => {
  const cx = 100;
  const cy = 100; // Center is at the bottom of the SVG viewBox
  const r = 60;
  const strokeWidth = 22;

  // Clamped value ensures the marker doesn't break out of the gauge boundaries
  const clampedValue = Math.min(Math.max(value, 0), max);
  
  // Calculate dynamic positions for the needle marker
  const markerAngle = 180 - (clampedValue / max) * 180;
  const markerInner = polarToCartesian(cx, cy, r - strokeWidth / 2 - 8, markerAngle);
  const markerOuter = polarToCartesian(cx, cy, r + strokeWidth / 2 + 8, markerAngle);

  // Calculate precise placement for text labels just outside the arc
  const t1Pos = polarToCartesian(cx, cy, r + strokeWidth / 2 + 15, 180 - (threshold1 / max) * 180);
  const t2Pos = polarToCartesian(cx, cy, r + strokeWidth / 2 + 15, 180 - (threshold2 / max) * 180);

  return (
    <Box sx={{ position: 'relative', width: 220, height: 120, display: 'flex', justifyContent: 'center', mr: 4 }}>
      <svg viewBox="0 0 200 110" width="100%" height="100%" style={{ overflow: 'visible' }}>
        <defs>
          <filter id="cutout-shadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="2" stdDeviation="4" floodColor="#000" floodOpacity="0.08" />
          </filter>
        </defs>

        {/* 1. Base Track (Creates the soft gray rim behind the colors) */}
        <path d={describeArc(cx, cy, r, 0, max, max)} fill="none" stroke="#F3F4F6" strokeWidth={strokeWidth + 8} />

        {/* 2. Dynamic Colored Zones */}
        <path d={describeArc(cx, cy, r, 0, threshold1, max)} fill="none" stroke="#1BCC83" strokeWidth={strokeWidth} />
        <path d={describeArc(cx, cy, r, threshold1, threshold2, max)} fill="none" stroke="#F39E3A" strokeWidth={strokeWidth} />
        <path d={describeArc(cx, cy, r, threshold2, max, max)} fill="none" stroke="#DB3A44" strokeWidth={strokeWidth} />

        {/* 3. The Needle Indicator */}
        <line 
          x1={markerInner.x} y1={markerInner.y} 
          x2={markerOuter.x} y2={markerOuter.y} 
          stroke="#6d6d6d9a" strokeWidth="3" strokeLinecap="round" 
        />

        {/* 4. Threshold Labels */}
        <text x={t1Pos.x} y={t1Pos.y} fontSize="11" fill="#6B7280" textAnchor="middle" alignmentBaseline="middle" fontWeight={600}>
          {threshold1}%
        </text>
        <text x={t2Pos.x} y={t2Pos.y} fontSize="11" fill="#6B7280" textAnchor="middle" alignmentBaseline="middle" fontWeight={600}>
          {threshold2}%
        </text>

        {/* 5. Center Cutout (Semi-Circle) & Dynamic Value Text */}
        <path 
          d={`M ${cx - 35} ${cy} A 35 35 0 0 1 ${cx + 35} ${cy} Z`} 
          fill="#ffffff" 
          filter="url(#cutout-shadow)" 
        />
        <text 
          x={cx} 
          y={cy - 12} // Shifted slightly higher to visually center inside the semi-circle
          fontSize="16" 
          fill="#333" 
          textAnchor="middle" 
          alignmentBaseline="middle" 
          fontWeight={800}
        >
          {value}%
        </text>
      </svg>
    </Box>
  );
};


// --- Main Panel Component ---
interface SellInInfoPanelProps {
  healthRate?: number; // Makes the entire panel data-driven!
}

export default function SellInInfoPanel({ healthRate = 0.27 }: SellInInfoPanelProps) {
  return (
    <Box sx={{ width: "100%", mb: 2 }}>
      {/* 1. Top Row: 4 Info Cards */}
      <Grid container spacing={2} sx={{ mb: 2 }}>
        {INFO_CARDS.map((card) => (
          <Grid size={{xs: 12, sm: 6, md: 3}} key={card.id}>
            <Paper
              elevation={0}
              sx={{
                p: 2.5,
                border: "1px solid #E1E4E8",
                borderTop: `4px solid ${card.color}`, // Colored top border
                borderRadius: 1,
                display: "flex",
                alignItems: "center",
                gap: 2,
                height: "100%",
              }}
            >
              {/* Colored Icon Box */}
              <Box
                sx={{
                  width: 40,
                  height: 40,
                  borderRadius: 2,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  bgcolor: `${card.color}15`, // 15% opacity of the base color
                  color: card.color,
                }}
              >
                {card.icon}
              </Box>
              
              {/* Text Data */}
              <Box>
                <Typography variant="h6" fontWeight={700} color="#2b2b2b" sx={{ mb: 0.5, lineHeight: 1 }}>
                  {card.amount}
                </Typography>
                <Typography variant="body2" color="text.secondary" fontWeight={500}>
                  {card.label}
                </Typography>
              </Box>
            </Paper>
          </Grid>
        ))}
      </Grid>

      {/* 2. Bottom Row: Liquidation AMT Health Check Banner */}
      <Paper elevation={0} sx={{ p: 3, border: "1px solid #E1E4E8", borderRadius: 1 }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 0.5, mb: 3 }}>
          <Typography variant="subtitle1" fontWeight={700} color="#2b2b2b">
            Liquidation AMT Health Check
          </Typography>
          <Tooltip title="This indicates the current health of your liquidation amounts." arrow placement="top">
            <InfoOutlinedIcon sx={{ fontSize: 18, color: "#999", cursor: "pointer" }} />
          </Tooltip>
        </Box>

        <Box sx={{ display: "flex", alignItems: "center", pl: 2 }}>
          {/* Dynamic Gauge Chart */}
          <HealthGauge value={healthRate} threshold1={80} threshold2={90} />

          {/* Details Box */}
          <Box sx={{ bgcolor: "#F7F8FA", px: 4, py: 2.5, borderRadius: 1 }}>
            <Box sx={{ display: "flex", gap: 1, mb: 1 }}>
              <Typography variant="body2" color="text.secondary" sx={{ width: 85, textAlign: "right" }}>Current Rate:</Typography>
              <Typography variant="body2" color="#333" fontWeight={600}>{healthRate}%</Typography>
            </Box>
            <Box sx={{ display: "flex", gap: 1 }}>
              <Typography variant="body2" color="text.secondary" sx={{ width: 85, textAlign: "right" }}>Level:</Typography>
              <Typography variant="body2" color="#333" fontWeight={600}>
                {healthRate < 80 ? "Healthy and reasonable." : healthRate < 90 ? "Warning level." : "Critical level."}
              </Typography>
            </Box>
          </Box>
        </Box>
      </Paper>
    </Box>
  );
}