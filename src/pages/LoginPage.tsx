// src/pages/LoginPage.tsx
import React from "react";
import {
  Box,
  Button,
  TextField,
  Typography,
  Link,
  InputAdornment,
  IconButton,
  Paper,
  MenuItem,
  Select,
  Tooltip,
} from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import QRcodeIcon from "@/assets/images/qrcode.svg?react";
import DesktopIcon from "@/assets/images/passwordLogin.svg?react";
import DummyQR from "@/assets/images/Dummy-QR-code.png"

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link as RouterLink, useNavigate } from "react-router-dom";

import loginimage from '@/assets/images/login-image.png';
import logo from "@/assets/images/Prama-Logo.png";
import { notify } from "@/utils/notify";

import { useLoginMutation, useLazyGetAdminInfoQuery } from '@/store/api/authApi';
import { useAppDispatch } from '@/store/hooks';
import { setUser } from '@/store/slices/authSlice';

// --- 1. Sub-Component: Header ---
const LoginHeader = () => {
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        width: "100%",
        p: 4,
      }}
    >
      <img src={logo} alt="Prama Logo" style={{ height: 32 }} />
      
      <Box sx={{ display: "flex", gap: 3, alignItems: "center" }}>
        <Link 
          component={RouterLink} 
          to="/terms-of-use" 
          underline="hover" 
          color="text.secondary" 
          variant="body2" 
          fontWeight={500}
        >
          Terms of Use
        </Link>
        <Link 
          component={RouterLink} 
          to="/privacy-policy" 
          underline="hover" 
          color="text.secondary" 
          variant="body2" 
          fontWeight={500}
        >
          Privacy Policy
        </Link>
        <Select
          size="small"
          defaultValue="EN"
          sx={{
            minWidth: 100,
            bgcolor: "#F7F8FA",
            "& fieldset": { border: "none" },
            fontWeight: 500,
            color: "text.secondary"
          }}
        >
          <MenuItem value="EN">English</MenuItem>
        </Select>
      </Box>
    </Box>
  );
};


// --- 2. Main Login Component ---
const LoginSchema = z.object({
  username: z.string().min(1, "Username is required"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

type LoginForm = z.infer<typeof LoginSchema>;

export default function LoginPage() {
  const [showPassword, setShowPassword] = React.useState(false);
  const [loginMode, setLoginMode] = React.useState<"password" | "qrcode">("password");

  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const [login, { isLoading: loginLoading }] = useLoginMutation();
  const [triggerAdminInfo, { isLoading: infoLoading }] = useLazyGetAdminInfoQuery();

  const {
    register,
    handleSubmit,
    formState: { errors },
    setError: setFormError,
  } = useForm<LoginForm>({ resolver: zodResolver(LoginSchema) });

  const onSubmit = async (values: LoginForm) => {
    try {
      const loginResult = await login({
        username: values.username.trim(),
        password: values.password,
      }).unwrap();

      if (loginResult.success) {
        const adminInfoResult = await triggerAdminInfo({ adminId: values.username }).unwrap();
        if (adminInfoResult.success) {
          dispatch(setUser(adminInfoResult.data));
          navigate('/saleorganize', { replace: true });
        } else {
          notify.error('Failed to fetch user details');
        }
      } else {
        setFormError('username', { type: 'server', message: 'Invalid credentials' });
      }
    } catch {
      setFormError('username', { type: 'server', message: 'Invalid credentials' });
    }
  };

  const isLoading = loginLoading || infoLoading;

  return (
    <Box sx={{ display: "flex", minHeight: "100vh", bgcolor: "#ffffff" }}>
      
      {/* LEFT COLUMN: Header + Form */}
      <Box
        sx={{
          width: "50%",
          display: "flex",
          flexDirection: "column",
          position: "relative",
        }}
      >
        {/* Render the Header at the top */}
        <LoginHeader />

        {/* Center the form in the remaining space */}
        <Box sx={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", p: 4, pt: 0 }}>
          
          <Paper 
            elevation={0} 
            sx={{ 
              width: "100%", 
              maxWidth: 440, 
              minHeight: 425,
              p: { xs: 3, md: 5 }, 
              borderRadius: 1, 
              border: "1px solid #E1E4E8",
              boxShadow: "0px 10px 40px rgba(0, 21, 41, 0.06)",
              position: "relative",
              overflow: "hidden" 
            }}
          >
            {loginMode === "password" ? (
              // ==========================================
              // MODE 1: PASSWORD LOGIN 
              // ==========================================
              <>
                <Tooltip title="Scan QR Code" placement="top-end" arrow>
                  <IconButton 
                    onClick={() => setLoginMode("qrcode")} // <-- UPDATED CLICK HANDLER
                    sx={{ 
                      position: "absolute", top: 0, right: 0, borderRadius: "0", 
                      width: 80, height: 80, padding: 0, 
                      opacity: 0.6, filter: "grayscale(20%)", transition: "all 0.3s ease-in-out", 
                      "&:hover": { opacity: 1, filter: "grayscale(0%)", bgcolor: "transparent" }
                    }}
                  >
                    <QRcodeIcon style={{ width: '100%', height: '100%' }} />
                  </IconButton>
                </Tooltip>

                <Typography variant="h5" fontSize="1.3rem" fontWeight={600} color="#2b2b2b" sx={{ mb: 4, mt: 2 }}>
                  Welcome to Prama
                </Typography>

                <form noValidate onSubmit={handleSubmit(onSubmit)}>
                  <TextField
                    {...register("username")}
                    fullWidth placeholder="Enter Username" error={!!errors.username} helperText={errors.username?.message as string | undefined} autoComplete="username" autoFocus sx={{ mb: 3 }}
                    InputProps={{ startAdornment: ( <InputAdornment position="start"> <PersonOutlineIcon sx={{ color: "text.secondary" }} /> </InputAdornment> ) }}
                  />

                  <TextField
                    {...register("password")}
                    type={showPassword ? "text" : "password"} fullWidth placeholder="Enter Password" error={!!errors.password} helperText={errors.password?.message as string | undefined} autoComplete="current-password" sx={{ mb: 2 }}
                    InputProps={{
                      startAdornment: ( <InputAdornment position="start"> <LockOutlinedIcon sx={{ color: "text.secondary" }} /> </InputAdornment> ),
                      endAdornment: ( <InputAdornment position="end"> <IconButton onClick={() => setShowPassword((s) => !s)} edge="end"> {showPassword ? <VisibilityOff fontSize="small" /> : <Visibility fontSize="small" />} </IconButton> </InputAdornment> )
                    }}
                  />

                  <Button
                    type="submit" variant="contained" fullWidth disabled={isLoading}
                    sx={{ mt: 7, py: 1.5, fontSize: "1rem", fontWeight: 500, bgcolor: "#19459D", boxShadow: "none", letterSpacing: "1px", "&:hover": { boxShadow: "none", bgcolor: "#12347A" } }}
                  >
                    {isLoading ? "Logging in…" : "LOGIN"}
                  </Button>

                  {/* <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mt: 2 }}>
                    <Link href="#" underline="hover" variant="body2" color="text.secondary" fontWeight={500}>Change Password</Link>
                    <Link href="#" underline="hover" variant="body2" color="text.secondary" fontWeight={500}>Unlock Account</Link>
                  </Box> */}
                </form>
              </>
            ) : (
              // ==========================================
              // MODE 2: QR CODE SCAN
              // ==========================================
              <>
                <Tooltip title="Password Login" placement="top-end" arrow>
                  <IconButton 
                    onClick={() => setLoginMode("password")}
                    sx={{ 
                      position: "absolute", top: 0, right: 0, borderRadius: "0", 
                      width: 80, height: 80, padding: 0, 
                      opacity: 0.6, filter: "grayscale(20%)", transition: "all 0.3s ease-in-out", 
                      "&:hover": { opacity: 1, filter: "grayscale(0%)", bgcolor: "transparent" }
                    }}
                  >
                    <DesktopIcon style={{ width: '100%', height: '100%' }} />
                  </IconButton>
                </Tooltip>

                <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", py: 3 }}>
                  <Typography variant="h6" fontSize="1.3rem" fontWeight={700} color="#2b2b2b" sx={{ mb: 2 }}>
                    Scan QR code to Sign In
                  </Typography>

                  {/* QR Code Placeholder (You will replace this with your actual QR generator later) */}
                  <Box 
                    sx={{ 
                      // width: 180, 
                      // height: 180, 
                      // bgcolor: "#C4C4C4", 
                      display: "flex", 
                      alignItems: "center", 
                      justifyContent: "center", 
                      mb: 3
                    }}
                  >
                    <img width={200} height={200} src={DummyQR} alt="QRcode" />
                  </Box>

                  <Typography variant="body2" color="text.secondary" fontWeight={500}>
                    Use Intrachat app to scan the QR code
                  </Typography>
                </Box>
              </>
            )}
          </Paper>
          
        </Box>
      </Box>

      {/* RIGHT COLUMN: Full Height Background Image */}
      <Box
        sx={{
          width: "50%",
          backgroundImage: `url(${loginimage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          borderLeft: "1px solid #E1E4E8"
        }}
      />
    </Box>
  );
}