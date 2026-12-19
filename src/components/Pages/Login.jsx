import React, { useState } from 'react';
import {
  Box,
  Container,
  Paper,
  Typography,
  Button,
  Stack,
  TextField,
  Alert,
  Divider,
} from '@mui/material';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../Context/AuthContext';

export default function Login() {
  const { user, isAdmin, loginWithEmail, logout } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const clean = email.trim().toLowerCase();
    if (!clean.endsWith('@upaep.mx')) {
      setError('Debes usar una cuenta institucional @upaep.mx.');
      return;
    }
    setError('');
    loginWithEmail({ name, email: clean });
    navigate(
      clean === 'mario.hernandezramirez@upaep.mx' || clean === 'liliana.adame@upaep.mx'
        ? '/administracion'
        : '/solicitud'
    );
  };

  return (
    <Container maxWidth="sm" sx={{ py: { xs: 4, md: 6 } }}>
      <Paper elevation={2} sx={{ p: { xs: 3, md: 4 }, borderRadius: 2 }}>
        <Typography variant="h5" fontWeight="bold" gutterBottom>
          Iniciar sesión institucional
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
          Accede con tu cuenta <strong>@upaep.mx</strong>. Los administradores autorizados
          verán la pestaña <strong>Administración</strong> en el menú.
        </Typography>

        {user ? (
          <Stack spacing={2}>
            <Alert severity={isAdmin ? 'success' : 'info'}>
              Sesión activa: <strong>{user.email}</strong> ({user.role})
            </Alert>
            <Button variant="outlined" color="primary" onClick={logout}>
              Cerrar sesión
            </Button>
          </Stack>
        ) : (
          <>
            <Stack spacing={1.5} sx={{ mb: 3 }}>
              <Button
                variant="contained"
                startIcon={<AdminPanelSettingsIcon />}
                onClick={() => {
                  loginWithEmail({
                    name: 'Mario Hernández',
                    email: 'mario.hernandezramirez@upaep.mx',
                  });
                  navigate('/administracion');
                }}
              >
                Acceso rápido Admin (mario.hernandezramirez@upaep.mx)
              </Button>
              <Button
                variant="outlined"
                startIcon={<AdminPanelSettingsIcon />}
                onClick={() => {
                  loginWithEmail({
                    name: 'Liliana Adame',
                    email: 'liliana.adame@upaep.mx',
                  });
                  navigate('/administracion');
                }}
              >
                Acceso rápido Admin (liliana.adame@upaep.mx)
              </Button>
            </Stack>

            <Divider sx={{ mb: 2 }}>o ingresa manualmente</Divider>

            <Box component="form" onSubmit={handleSubmit}>
              <Stack spacing={2}>
                <TextField
                  label="Nombre (opcional)"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  fullWidth
                />
                <TextField
                  label="Correo @upaep.mx"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  fullWidth
                />
                {error && <Alert severity="error">{error}</Alert>}
                <Button type="submit" variant="contained" startIcon={<AccountCircleIcon />}>
                  Continuar con Google (UPAEP)
                </Button>
              </Stack>
            </Box>
          </>
        )}
      </Paper>
    </Container>
  );
}