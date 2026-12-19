import React, { useState } from 'react';
import {
  Box,
  Container,
  Paper,
  Typography,
  Button,
  Grid,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  TextField,
  Alert,
  Avatar,
  Chip,
  Divider,
} from '@mui/material';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ClearIcon from '@mui/icons-material/Clear';
import ExitToAppIcon from '@mui/icons-material/ExitToApp';
import DevicesIcon from '@mui/icons-material/Devices';

// Valor temporal simulando la disponibilidad (luego vendrá de Firebase)
const DISPONIBILIDAD_DEMO = 15;

export default function Solicitud() {
  // Estado temporal de autenticación con @upaep.mx
  const [user, setUser] = useState(null);

  // Estados del formulario
  const [cantidad, setCantidad] = useState('');
  const [fecha, setFecha] = useState('');
  const [motivo, setMotivo] = useState('');
  const [mensaje, setMensaje] = useState(null);

  // Fecha mínima: hoy (YYYY-MM-DD)
  const hoy = new Date().toISOString().split('T')[0];

  // Simulación de inicio de sesión con Google (@upaep.mx)
  const handleLoginSimulado = () => {
    setUser({
      name: 'Mario Hernández',
      email: 'mario.hernandez@upaep.mx',
      role: 'Profesor / Alumno',
    });
    setMensaje(null);
  };

  const handleLogoutSimulado = () => {
    setUser(null);
    handleLimpiar();
  };

  const handleLimpiar = () => {
    setCantidad('');
    setFecha('');
    setMotivo('');
    setMensaje(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!user) {
      setMensaje({
        type: 'warning',
        text: 'Primero debes iniciar sesión con tu cuenta institucional @upaep.mx.',
      });
      return;
    }

    if (!cantidad || !fecha) {
      setMensaje({
        type: 'error',
        text: 'Por favor selecciona la cantidad de Chromebooks y la fecha de uso.',
      });
      return;
    }

    setMensaje({
      type: 'success',
      text: `Solicitud lista para ${cantidad} Chromebook(s) el día ${fecha} a nombre de ${user.email}. (Modo prueba: aún sin conectar a Firebase)`,
    });
  };

  // Genera las opciones del 1 al máximo disponible
  const opcionesCantidad = Array.from({ length: DISPONIBILIDAD_DEMO }, (_, i) => i + 1);

  return (
    <Container maxWidth="md" sx={{ py: { xs: 3, md: 5 } }}>
      <Paper elevation={2} sx={{ p: { xs: 2.5, md: 4 }, borderRadius: 2 }}>
        {/* Encabezado */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1 }}>
          <DevicesIcon color="primary" fontSize="large" />
          <Typography variant="h5" component="h1" fontWeight="bold">
            Solicitud de Chromebooks
          </Typography>
        </Box>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
          Inicia sesión con tu cuenta institucional <strong>@upaep.mx</strong> para reservar equipos.
        </Typography>

        {/* Bloque de Autenticación (Simulado por ahora) */}
        <Box
          sx={{
            p: 2,
            mb: 3,
            borderRadius: 2,
            backgroundColor: 'background.default',
            border: '1px solid',
            borderColor: 'divider',
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            alignItems: { xs: 'stretch', sm: 'center' },
            justifyContent: 'space-between',
            gap: 2,
          }}
        >
          {!user ? (
            <>
              <Typography variant="body2" color="text.secondary">
                No has iniciado sesión con Google (UPAEP).
              </Typography>
              <Button
                variant="contained"
                color="primary"
                startIcon={<AccountCircleIcon />}
                onClick={handleLoginSimulado}
                sx={{ whiteSpace: 'nowrap' }}
              >
                Iniciar sesión con @upaep.mx
              </Button>
            </>
          ) : (
            <>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                <Avatar sx={{ bgcolor: 'primary.main' }}>
                  {user.name.charAt(0)}
                </Avatar>
                <Box>
                  <Typography variant="subtitle2" fontWeight="bold">
                    {user.name}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {user.email}
                  </Typography>
                </Box>
                <Chip label="Verificado" color="success" size="small" sx={{ ml: 1 }} />
              </Box>
              <Button
                variant="outlined"
                color="inherit"
                size="small"
                startIcon={<ExitToAppIcon />}
                onClick={handleLogoutSimulado}
              >
                Salir
              </Button>
            </>
          )}
        </Box>

        <Divider sx={{ mb: 3 }} />

        {/* Formulario de Solicitud */}
        <Box component="form" onSubmit={handleSubmit}>
          <Grid container spacing={2.5}>
            {/* Cantidad de Chromebooks */}
            <Grid size={{ xs: 6, sm: 6 }}>
              <FormControl fullWidth required disabled={!user}>
                <InputLabel id="cantidad-label">Cantidad de Chromebooks</InputLabel>
                <Select
                  labelId="cantidad-label"
                  id="cantidad-select"
                  value={cantidad}
                  label="Cantidad de Chromebooks"
                  onChange={(e) => setCantidad(e.target.value)}
                >
                  {opcionesCantidad.map((num) => (
                    <MenuItem key={num} value={num}>
                      {num} 
                      {/* {num === 1 ? 'Chromebook' : 'Chromebooks'} */}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
              <Typography variant="caption" color="text.secondary" sx={{ mt: 0.5, display: 'block' }}>
                Disponibilidad de prueba: {DISPONIBILIDAD_DEMO} equipos
              </Typography>
            </Grid>

            {/* Día de uso */}
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                required
                disabled={!user}
                id="fecha-uso"
                label="Día de uso"
                type="date"
                value={fecha}
                onChange={(e) => setFecha(e.target.value)}
                slotProps={{
                  inputLabel: { shrink: true },
                  htmlInput: { min: hoy },
                }}
              />
            </Grid>

            {/* Campo opcional: Clase o motivo */}
            <Grid size={{ xs: 12 }}>
              <TextField
                fullWidth
                disabled={!user}
                id="motivo-uso"
                label="Materia, grupo o motivo (opcional)"
                placeholder="Ej. Taller de programación - Salón 204"
                value={motivo}
                onChange={(e) => setMotivo(e.target.value)}
                multiline
                rows={2}
              />
            </Grid>

            {/* Mensaje de alerta */}
            {mensaje && (
              <Grid size={{ xs: 12 }}>
                <Alert severity={mensaje.type} onClose={() => setMensaje(null)}>
                  {mensaje.text}
                </Alert>
              </Grid>
            )}

            {/* Botones Confirmar y Limpiar (mismo alto y ancho) */}
            <Grid size={{ xs: 12 }}>
              <Box
                sx={{
                  display: 'flex',
                  flexDirection: { xs: 'column', sm: 'row' },
                  gap: 2,
                  mt: 1,
                }}
              >
                <Button
                  type="submit"
                  variant="contained"
                  color="primary"
                  size="large"
                  disabled={!user}
                  startIcon={<CheckCircleIcon />}
                  sx={{ flex: { sm: '1 1 0' }, minHeight: 48 }}
                >
                  Confirmar Solicitud
                </Button>

                <Button
                  type="button"
                  variant="outlined"
                  color="primary"
                  size="large"
                  onClick={handleLimpiar}
                  startIcon={<ClearIcon />}
                  sx={{ flex: { sm: '1 1 0' }, minHeight: 48 }}
                >
                  Limpiar
                </Button>
              </Box>
            </Grid>
          </Grid>
        </Box>
      </Paper>
    </Container>
  );
}