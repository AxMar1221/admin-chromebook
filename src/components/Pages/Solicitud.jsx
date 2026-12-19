import React, { useMemo, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Container,
  FormControl,
  Grid,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import GoogleIcon from '@mui/icons-material/Google';
import SendIcon from '@mui/icons-material/Send';
import { useAuth, HORARIOS_PRESTAMO } from '../Context/AuthContext';
import UserBadge from '../../Shared/UserBadge';

const CARRITOS = [
  { id: 'carro-1', nombre: 'Carro 1 (Asus)', max: 32 },
  { id: 'carro-2', nombre: 'Carro 2 (Asus)', max: 30 },
  { id: 'carro-3', nombre: 'Carro 3 (25 Lenovo · 6 Asus)', max: 31 },
  { id: 'carro-4', nombre: 'Carro 4 (HP)', max: 33 },
];

export default function Solicitud() {
  const { user, isAuthenticated, authLoading, authError, loginWithGoogleUpaep, agregarPrestamo } =
    useAuth();

  const hoyIso = useMemo(() => new Date().toISOString().split('T')[0], []);

  const [carroId, setCarroId] = useState('carro-1');
  const [fecha, setFecha] = useState(hoyIso);
  const [horario, setHorario] = useState(HORARIOS_PRESTAMO[0]);
  const [cantidad, setCantidad] = useState(10);
  const [motivo, setMotivo] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const carroSeleccionado = CARRITOS.find((c) => c.id === carroId) || CARRITOS[0];

  const handleLogin = async () => {
    setFeedback(null);
    try {
      await loginWithGoogleUpaep();
    } catch (err) {
      setFeedback({ type: 'error', text: err.message || 'No se pudo iniciar sesión.' });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFeedback(null);

    if (!isAuthenticated) {
      setFeedback({ type: 'warning', text: 'Inicia sesión con tu correo @upaep.mx para solicitar.' });
      return;
    }

    const qty = Number(cantidad);
    if (!qty || qty < 1 || qty > carroSeleccionado.max) {
      setFeedback({
        type: 'error',
        text: `Ingresa una cantidad entre 1 y ${carroSeleccionado.max} equipos.`,
      });
      return;
    }

    setSubmitting(true);
    try {
      await agregarPrestamo({
        carroId: carroSeleccionado.id,
        carroNombre: carroSeleccionado.nombre,
        cantidad: qty,
        fecha,
        horario,
        motivo: motivo.trim(),
      });
      setMotivo('');
      setFeedback({
        type: 'success',
        text: 'Solicitud registrada en estatus Apartado.',
      });
    } catch {
      setFeedback({
        type: 'error',
        text: 'No se pudo registrar la solicitud. Verifica tu sesión institucional.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Container maxWidth="md" sx={{ py: { xs: 3, md: 5 } }}>
      <Paper elevation={2} sx={{ p: { xs: 3, md: 4 }, borderRadius: 2 }}>
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          justifyContent="space-between"
          alignItems={{ xs: 'flex-start', sm: 'center' }}
          spacing={2}
          sx={{ mb: 3 }}
        >
          <Box>
            <Typography variant="h5" fontWeight="bold">
              Solicitud de préstamo de Chromebooks
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Autenticación obligatoria con cuenta institucional @upaep.mx.
            </Typography>
          </Box>

          {isAuthenticated && <UserBadge user={user} />}
        </Stack>

        {authError && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {authError}
          </Alert>
        )}

        {!authLoading && !isAuthenticated ? (
          <Paper variant="outlined" sx={{ p: 3, textAlign: 'center', borderRadius: 2 }}>
            <Typography variant="body1" sx={{ mb: 2 }}>
              Para apartar un carrito, inicia sesión con tu correo institucional.
            </Typography>
            <Button
              variant="contained"
              startIcon={<GoogleIcon />}
              onClick={handleLogin}
            >
              Continuar con Google (@upaep.mx)
            </Button>
          </Paper>
        ) : (
          <Box component="form" onSubmit={handleSubmit}>
            <Grid container spacing={2}>
              <Grid size={{ xs: 12, sm: 6 }}>
                <FormControl fullWidth size="small">
                  <InputLabel id="sol-carro-label">Carrito</InputLabel>
                  <Select
                    labelId="sol-carro-label"
                    value={carroId}
                    label="Carrito"
                    onChange={(e) => setCarroId(e.target.value)}
                  >
                    {CARRITOS.map((c) => (
                      <MenuItem key={c.id} value={c.id}>
                        {c.nombre} (máx. {c.max})
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>

              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField
                  fullWidth
                  size="small"
                  type="date"
                  label="Fecha"
                  value={fecha}
                  onChange={(e) => setFecha(e.target.value)}
                  slotProps={{ inputLabel: { shrink: true } }}
                  required
                />
              </Grid>

              <Grid size={{ xs: 12, sm: 6 }}>
                <FormControl fullWidth size="small">
                  <InputLabel id="sol-horario-label">Horario</InputLabel>
                  <Select
                    labelId="sol-horario-label"
                    value={horario}
                    label="Horario"
                    onChange={(e) => setHorario(e.target.value)}
                  >
                    {HORARIOS_PRESTAMO.map((h) => (
                      <MenuItem key={h} value={h}>
                        {h}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>

              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField
                  fullWidth
                  size="small"
                  type="number"
                  label="Cantidad de Chromebooks"
                  value={cantidad}
                  onChange={(e) => setCantidad(e.target.value)}
                  slotProps={{ htmlInput: { min: 1, max: carroSeleccionado.max } }}
                  required
                />
              </Grid>

              <Grid size={{ xs: 12 }}>
                <TextField
                  fullWidth
                  size="small"
                  label="Materia o salón (opcional)"
                  value={motivo}
                  onChange={(e) => setMotivo(e.target.value)}
                />
              </Grid>

              {feedback && (
                <Grid size={{ xs: 12 }}>
                  <Alert severity={feedback.type}>{feedback.text}</Alert>
                </Grid>
              )}

              <Grid size={{ xs: 12 }}>
                <Button
                  type="submit"
                  variant="contained"
                  endIcon={<SendIcon />}
                  disabled={submitting || authLoading}
                >
                  {submitting ? 'Enviando...' : 'Solicitar préstamo'}
                </Button>
              </Grid>
            </Grid>
          </Box>
        )}
      </Paper>
    </Container>
  );
}