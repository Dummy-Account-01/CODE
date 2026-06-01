// src/theme/index.ts
import { createTheme } from "@mui/material/styles";

declare module "@mui/material/styles" {
  interface Palette {
    brand?: Palette["primary"];
  }
  interface PaletteOptions {
    brand?: PaletteOptions["primary"];
  }
}

const theme = createTheme({
  typography: {
    fontFamily: `
      -apple-system,
      BlinkMacSystemFont,
      "Segoe UI",
      "PingFang SC",
      "Hiragino Sans GB",
      "Microsoft YaHei",
      "Helvetica Neue",
      Helvetica,
      Arial,
      sans-serif,
      "Apple Color Emoji",
      "Segoe UI Emoji",
      "Segoe UI Symbol"
    `,
    fontSize: 14, 

    body1: {
      fontSize: "14px",
    },
    body2: {
      fontSize: "14px",
    },
    subtitle1: {
      fontSize: "14px",
    },
    subtitle2: {
      fontSize: "14px",
    },
  },

  palette: {
    primary: {
      main: "#19459D",
      contrastText: "#fff",
    },
    text: {
      primary: "#111827",
      secondary: "#6C6E71",
    },
    background: {
      default: "#F7F8FA",
      paper: "#FFFFFF",
    },
    brand: {
      main: "#19459D",
      contrastText: "#fff",
    },
  },

  shape: {
    borderRadius: 12,
  },

  components: {
    MuiTypography: {
      styleOverrides: {
        root: {
          fontSize: "14px", 
        },
      },
    },

    MuiListItemText: {
      styleOverrides: {
        primary: {
          fontSize: "14px", 
        },
      },
    },

    MuiMenuItem: {
      styleOverrides: {
        root: {
          fontSize: "14px",
        },
      },
    },

    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: "none",
          borderRadius: 8,
          fontSize: "14px",
        },
      },
    },
  },
});

export default theme;
