// src/components/ProtectedRoute.tsx
import React, { useEffect, useState } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { useLazyGetAdminInfoQuery } from '@/store/api/authApi';
import { setUser } from '@/store/slices/authSlice';
import { Box, CircularProgress } from '@mui/material';

interface ProtectedRouteProps {
  children?: React.ReactNode;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const dispatch = useAppDispatch();
  const user = localStorage.getItem("userName");
  const [trigger, { isLoading }] = useLazyGetAdminInfoQuery();
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const result = await trigger().unwrap();
        if (result.success) {
          dispatch(setUser(result.data));
        }
      } catch (error) {
        console.error('[ProtectedRoute] Error fetching user:', error);
      } finally {
        setIsInitialized(true);
      }
    };

    // Only fetch if we DO NOT have a user AND we haven't initialized yet
    if (!user && !isInitialized) {
      fetchUser();
    } else if (user) {
      // User already exists, no need to fetch
      setIsInitialized(true);
    }
  }, [user, trigger, dispatch, isInitialized]);

  // Show loader while initializing or while query is loading
  if (!isInitialized || isLoading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        <CircularProgress />
      </Box>
    );
  }

  // After initialization, if still no user, redirect to login
  if (!user) {
     
    return <Navigate to="/login" replace />;
  }

  // User is authenticated – render children or outlet
  return children ? <>{children}</> : <Outlet />;
};

export default ProtectedRoute;