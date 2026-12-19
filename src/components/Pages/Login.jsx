import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Container,
  Paper,
  Stack,
  Typography,
} from '@mui/material';
import GoogleIcon from '@mui/icons-material/Google';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';
import { useAuth } from '../Context/AuthContext';
import UserBadge from '../../Shared/UserBadge';

export default function Login() {
  const navigate = useNavigate();
  const {
    user,
    isAuthenticated,
    isAdmin,
    authLoading,
    adminChecking,
    authError,
    loginWithGoogle,
    logout,
  } = useAuth();

  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (!authLoading && !adminChecking && isAuthenticated && isAdmin) {
      navigate('/administracion', { replace: true });
    }
  }, [authLoading, adminChecking, isAuthenticated, isAdmin, navigate]);

  const handleGoogleLogin = async () => {
    setMessage('');
    setSubmitting(true);
    try {
      await loginWithGoogle();
    } catch (err) {
      setMessage(err?.message || 'No se pudo iniciar sesión con Google.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Container maxWidth="sm" sx={{ py: { xs: 5, md: 8 } }}>
      <Paper elevation={2} sx={{ p: { xs: 3, md: 4 }, borderRadius: 2, textAlign: 'center' }}>
        <Stack spacing={2.5} alignItems="center">
          <AdminPanelSettingsIcon color="primary" sx={{ fontSize: 44 }} />
          <Box>
            <Typography variant="h5" fontWeight="bold">
              Acceso de Administración
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Exclusivo para cuentas administrativas autorizadas en Firestore.
            </Typography>
          </Box>

          {(authError || message) && (
            <Alert severity="error" sx={{ width: '100%', textAlign: 'left' }}>
              {authError || message}
            </Alert>
          )}

          {isAuthenticated && !adminChecking && !isAdmin && (
            <Alert severity="warning" sx={{ width: '100%', textAlign: 'left' }}>
              <Stack spacing={1.5}>
                <UserBadge user={user} />
                <Typography variant="body2">
                  Tu cuenta no tiene permisos de administración para gestionar devoluciones.
                </Typography>
                <Button size="small" variant="outlined" onClick={logout}>
                  Cerrar sesión
                </Button>
              </Stack>
            </Alert>
          )}

          {!isAdmin && (
            <Button
              variant="contained"
              size="large"
              startIcon={submitting || adminChecking ? <CircularProgress size={18} color="inherit" /> : <GoogleIcon />}
              disabled={submitting || authLoading || adminChecking}
              onClick={handleGoogleLogin}
              sx={{ px: 3 }}
            >
              Iniciar sesión con Google
            </Button>
          )}
        </Stack>
      </Paper>
    </Container>
  );
}