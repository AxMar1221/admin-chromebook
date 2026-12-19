import React, { useMemo, useState } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import {
  Alert,
  Box,
  Button,
  Chip,
  Container,
  FormControl,
  Grid,
  IconButton,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Tooltip,
  Typography,
} from '@mui/material';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import TodayIcon from '@mui/icons-material/Today';
import LockOpenIcon from '@mui/icons-material/LockOpen';
import { useAuth, HORARIOS_PRESTAMO } from '../Context/AuthContext';

const CARROS = [
  { id: 'carro-1', codigo: 'C1', nombre: 'Carro 1 · Asus', capacidad: 32 },
  { id: 'carro-2', codigo: 'C2', nombre: 'Carro 2 · Asus', capacidad: 30 },
  { id: 'carro-3', codigo: 'C3', nombre: 'Carro 3 · Mixto', capacidad: 31 },
  { id: 'carro-4', codigo: 'C4', nombre: 'Carro 4 · HP', capacidad: 33 },
];

const ESTATUS_QUE_DESCUENTAN = new Set(['apartado', 'en uso']);

function toLocalIsoDate(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function shiftIsoDate(isoDate, deltaDays) {
  const base = isoDate || toLocalIsoDate();
  const [y, m, d] = base.split('-').map(Number);
  const date = new Date(y, m - 1, d + deltaDays);
  return toLocalIsoDate(date);
}

function formatReadableDate(isoDate) {
  if (!isoDate) return '';
  const [y, m, d] = isoDate.split('-').map(Number);
  const date = new Date(y, m - 1, d);
  return date.toLocaleDateString('es-MX', {
    weekday: 'long',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

function parseSlotStartMinutes(horario) {
  const startPart = String(horario || '').split('-')[0]?.trim();
  const [hh, mm] = startPart.split(':').map(Number);
  if (Number.isNaN(hh) || Number.isNaN(mm)) return null;
  return hh * 60 + mm;
}

function isHorarioYaIniciado(fechaIso, horario, hoyIso, ahoraMinutos) {
  if (!fechaIso || !hoyIso) return false;
  if (fechaIso < hoyIso) return true;
  if (fechaIso > hoyIso) return false;

  const slotStart = parseSlotStartMinutes(horario);
  if (slotStart === null) return false;
  return ahoraMinutos >= slotStart;
}

function resolverEstadoCelda({
  disponibles,
  comprometidos,
  enUsoCount,
  apartadoCount,
  horarioIniciado,
}) {
  if (!comprometidos) {
    return { color: 'success', estadoLabel: 'Libre' };
  }

  // Rojo: confirmado "en uso" OR ya es/pasó el horario de un préstamo "apartado"
  if (enUsoCount > 0 || (apartadoCount > 0 && horarioIniciado)) {
    return {
      color: 'error',
      estadoLabel: disponibles === 0 ? 'En uso / Agotado' : `${disponibles} libres · En uso`,
    };
  }

  // Naranja: solo solicitudes "apartado" antes de su horario (o agotado por apartado futuro)
  return {
    color: 'warning',
    estadoLabel: disponibles === 0 ? 'Apartado / Agotado' : `${disponibles} libres · Apartado`,
  };
}

export default function Disponibilidad() {
  const { isAuthenticated, prestamos } = useAuth();
  const hoyIso = useMemo(() => toLocalIsoDate(), []);

  const [fecha, setFecha] = useState(hoyIso);
  const [horarioSeleccionado, setHorarioSeleccionado] = useState('todos');

  const ahoraMinutos = useMemo(() => {
    const now = new Date();
    return now.getHours() * 60 + now.getMinutes();
  }, [fecha, prestamos]);

  // Mapa: `${carroId}__${horario}` -> { comprometidos, enUso, apartado }
  const ocupacionPorSlot = useMemo(() => {
    const map = new Map();
    if (!isAuthenticated) return map;

    prestamos.forEach((item) => {
      if (item.fecha !== fecha) return;
      if (!ESTATUS_QUE_DESCUENTAN.has(item.estatus)) return;

      const key = `${item.carroId}__${item.horario}`;
      const qty = Math.max(0, Number(item.cantidad) || 0);
      const current = map.get(key) || { comprometidos: 0, enUso: 0, apartado: 0 };

      current.comprometidos += qty;
      if (item.estatus === 'en uso') {
        current.enUso += qty;
      } else if (item.estatus === 'apartado') {
        current.apartado += qty;
      }

      map.set(key, current);
    });

    return map;
  }, [isAuthenticated, prestamos, fecha]);

  const horariosVisibles = useMemo(() => {
    if (horarioSeleccionado === 'todos') return HORARIOS_PRESTAMO;
    return HORARIOS_PRESTAMO.includes(horarioSeleccionado)
      ? [horarioSeleccionado]
      : HORARIOS_PRESTAMO;
  }, [horarioSeleccionado]);

  const resumenDia = useMemo(() => {
    let comprometidosTotal = 0;
    let apartadoTotal = 0;
    let enUsoTotal = 0;

    if (isAuthenticated) {
      prestamos.forEach((item) => {
        if (item.fecha !== fecha || !ESTATUS_QUE_DESCUENTAN.has(item.estatus)) return;
        const qty = Math.max(0, Number(item.cantidad) || 0);
        comprometidosTotal += qty;
        if (item.estatus === 'en uso') enUsoTotal += qty;
        if (item.estatus === 'apartado') apartadoTotal += qty;
      });
    }

    return { comprometidosTotal, apartadoTotal, enUsoTotal };
  }, [isAuthenticated, prestamos, fecha]);

  return (
    <Container maxWidth="xl" sx={{ py: { xs: 3, md: 4 } }}>
      <Paper elevation={1} sx={{ p: { xs: 2, md: 3 }, borderRadius: 2, mb: 3 }}>
        <Stack
          direction={{ xs: 'column', md: 'row' }}
          justifyContent="space-between"
          alignItems={{ xs: 'flex-start', md: 'center' }}
          spacing={1.5}
          sx={{ mb: 2.5 }}
        >
          <Box>
            <Typography variant="h5" fontWeight="bold">
              Disponibilidad de Chromebooks
            </Typography>
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ textTransform: 'capitalize' }}
            >
              {formatReadableDate(fecha)} · Descuenta solicitudes en estatus Apartado y En uso
            </Typography>
          </Box>

          <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
            <Chip size="small" color="warning" variant="outlined" label="Naranja: Solo solicitud (apartado)" />
            <Chip size="small" color="error" variant="outlined" label="Rojo: En uso o horario ya iniciado" />
            {isAuthenticated && (
              <Chip
                size="small"
                color="primary"
                variant="outlined"
                label={`Día: ${resumenDia.apartadoTotal} apartado · ${resumenDia.enUsoTotal} en uso`}
              />
            )}
          </Stack>
        </Stack>

        {!isAuthenticated && (
          <Alert
            severity="info"
            icon={<LockOpenIcon fontSize="inherit" />}
            sx={{ mb: 2.5 }}
            action={
              <Button size="small" color="inherit" component={RouterLink} to="/solicitud">
                Iniciar sesión
              </Button>
            }
          >
            Consulta pública activa con capacidad base. Para descontar préstamos apartados o en uso
            en tiempo real (sin exponer datos de solicitantes), inicia sesión con tu cuenta @upaep.mx.
          </Alert>
        )}

        <Grid container spacing={2} alignItems="center">
          <Grid size={{ xs: 12, md: 7 }}>
            <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap">
              <Tooltip title="Día anterior">
                <IconButton
                  color="primary"
                  onClick={() => setFecha((prev) => shiftIsoDate(prev, -1))}
                  aria-label="Día anterior"
                >
                  <ChevronLeftIcon />
                </IconButton>
              </Tooltip>

              <TextField
                size="small"
                type="date"
                label="Fecha"
                value={fecha}
                onChange={(e) => setFecha(e.target.value || hoyIso)}
                slotProps={{ inputLabel: { shrink: true } }}
                sx={{ minWidth: 165 }}
              />

              <Tooltip title="Día siguiente">
                <IconButton
                  color="primary"
                  onClick={() => setFecha((prev) => shiftIsoDate(prev, 1))}
                  aria-label="Día siguiente"
                >
                  <ChevronRightIcon />
                </IconButton>
              </Tooltip>

              <Button
                size="small"
                variant={fecha === hoyIso ? 'contained' : 'outlined'}
                startIcon={<TodayIcon />}
                onClick={() => setFecha(hoyIso)}
              >
                Hoy
              </Button>
            </Stack>
          </Grid>

          <Grid size={{ xs: 12, md: 5 }}>
            <FormControl fullWidth size="small">
              <InputLabel id="disp-horario-label">Horario</InputLabel>
              <Select
                labelId="disp-horario-label"
                value={horarioSeleccionado}
                label="Horario"
                onChange={(e) => setHorarioSeleccionado(e.target.value)}
              >
                <MenuItem value="todos">Todos los horarios</MenuItem>
                {HORARIOS_PRESTAMO.map((h) => (
                  <MenuItem key={h} value={h}>
                    {h}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>
        </Grid>
      </Paper>

      <Paper elevation={1} sx={{ borderRadius: 2, overflow: 'hidden' }}>
        <TableContainer>
          <Table size="small">
            <TableHead>
              <TableRow sx={{ backgroundColor: '#FAFAFA' }}>
                <TableCell sx={{ fontWeight: 'bold', whiteSpace: 'nowrap' }}>Horario</TableCell>
                {CARROS.map((carro) => (
                  <TableCell key={carro.id} align="center" sx={{ fontWeight: 'bold' }}>
                    <Typography variant="body2" fontWeight="bold">
                      {carro.nombre}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Máx. {carro.capacidad}
                    </Typography>
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {horariosVisibles.map((horario) => {
                const horarioIniciado = isHorarioYaIniciado(fecha, horario, hoyIso, ahoraMinutos);

                return (
                  <TableRow key={horario} hover>
                    <TableCell sx={{ fontWeight: 600, whiteSpace: 'nowrap' }}>{horario}</TableCell>
                    {CARROS.map((carro) => {
                      const key = `${carro.id}__${horario}`;
                      const slot = isAuthenticated
                        ? ocupacionPorSlot.get(key) || { comprometidos: 0, enUso: 0, apartado: 0 }
                        : { comprometidos: 0, enUso: 0, apartado: 0 };

                      const disponibles = Math.max(0, carro.capacidad - slot.comprometidos);
                      const { color, estadoLabel } = resolverEstadoCelda({
                        disponibles,
                        comprometidos: slot.comprometidos,
                        enUsoCount: slot.enUso,
                        apartadoCount: slot.apartado,
                        horarioIniciado,
                      });

                      return (
                        <TableCell key={carro.id} align="center">
                          <Stack
                            direction="row"
                            spacing={0.75}
                            justifyContent="center"
                            alignItems="center"
                          >
                            <Chip size="small" color={color} label={estadoLabel} />
                            {isAuthenticated && slot.comprometidos > 0 && (
                              <Typography variant="caption" color="text.secondary">
                                (-{slot.comprometidos})
                              </Typography>
                            )}
                          </Stack>
                        </TableCell>
                      );
                    })}
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        justifyContent="space-between"
        alignItems={{ xs: 'flex-start', sm: 'center' }}
        spacing={1}
        sx={{ mt: 2 }}
      >
        <Typography variant="caption" color="text.secondary">
          Los préstamos en estatus <strong>Devuelto</strong> liberan automáticamente el cupo para
          nuevas solicitudes.
        </Typography>
        <Button variant="contained" size="small" component={RouterLink} to="/solicitud">
          Ir a solicitar préstamo
        </Button>
      </Stack>
    </Container>
  );
}