import React, { useMemo, useState } from 'react';
import {
  Container,
  Paper,
  Typography,
  Grid,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  Button,
  Stack,
  Alert,
  IconButton,
  Tooltip,
  Box,
} from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import AssignmentReturnIcon from '@mui/icons-material/AssignmentReturn';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import TodayIcon from '@mui/icons-material/Today';
import { useAuth, HORARIOS_PRESTAMO } from '../Context/AuthContext';

const ESTATUS_CONFIG = {
  apartado: { label: 'Apartado', color: 'warning' },
  'en uso': { label: 'En uso', color: 'info' },
  devuelto: { label: 'Devuelto', color: 'success' },
};

function toLocalIsoDate(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function shiftIsoDate(isoDate, deltaDays) {
  const base = isoDate ? isoDate : toLocalIsoDate();
  const [y, m, d] = base.split('-').map(Number);
  const date = new Date(y, m - 1, d + deltaDays);
  return toLocalIsoDate(date);
}

function formatReadableDate(isoDate) {
  if (!isoDate) return 'Todas las fechas';
  const [y, m, d] = isoDate.split('-').map(Number);
  const date = new Date(y, m - 1, d);
  return date.toLocaleDateString('es-MX', {
    weekday: 'long',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export default function Administracion() {
  const { user, isAdmin, prestamos, actualizarEstatusPrestamo } = useAuth();
  const hoyIso = useMemo(() => toLocalIsoDate(), []);

  const [fechaFiltro, setFechaFiltro] = useState(hoyIso);
  const [horarioFiltro, setHorarioFiltro] = useState('todos');
  const [estatusFiltro, setEstatusFiltro] = useState('todos');

  const prestamosDelDia = useMemo(() => {
    return prestamos.filter((item) => !fechaFiltro || item.fecha === fechaFiltro);
  }, [prestamos, fechaFiltro]);

  const resumenEstatus = useMemo(() => {
    const base = {
      apartado: { count: 0, equipos: 0 },
      'en uso': { count: 0, equipos: 0 },
      devuelto: { count: 0, equipos: 0 },
    };

    prestamosDelDia.forEach((item) => {
      const key = base[item.estatus] ? item.estatus : 'apartado';
      base[key].count += 1;
      base[key].equipos += Number(item.cantidad) || 0;
    });

    return base;
  }, [prestamosDelDia]);

  const filtrados = useMemo(() => {
    return prestamosDelDia.filter((item) => {
      const matchHorario = horarioFiltro === 'todos' || item.horario === horarioFiltro;
      const matchEstatus = estatusFiltro === 'todos' || item.estatus === estatusFiltro;
      return matchHorario && matchEstatus;
    });
  }, [prestamosDelDia, horarioFiltro, estatusFiltro]);

  const toggleChipEstatus = (key) => {
    setEstatusFiltro((prev) => (prev === key ? 'todos' : key));
  };

  if (!isAdmin) {
    return (
      <Container maxWidth="md" sx={{ py: 5 }}>
        <Alert severity="error">
          Acceso restringido. Esta sección solo está disponible para{' '}
          <strong>mario.hernandezramirez@upaep.mx</strong> y <strong>liliana.adame@upaep.mx</strong>.
        </Alert>
      </Container>
    );
  }

  return (
    <Container maxWidth="xl" sx={{ py: { xs: 3, md: 4 } }}>
      <Paper elevation={1} sx={{ p: { xs: 2, md: 3 }, borderRadius: 2, mb: 3 }}>
        <Stack
          direction={{ xs: 'column', md: 'row' }}
          justifyContent="space-between"
          alignItems={{ xs: 'flex-start', md: 'center' }}
          spacing={1}
          sx={{ mb: 2 }}
        >
          <Stack direction="row" alignItems="center" spacing={1}>
            <AdminPanelSettingsIcon color="primary" />
            <Typography variant="h5" fontWeight="bold">
              Administración de Préstamos y Devoluciones
            </Typography>
          </Stack>
          <Chip label={`Admin: ${user.email}`} color="primary" variant="outlined" />
        </Stack>

        <Grid container spacing={2} alignItems="center">
          <Grid size={{ xs: 12, md: 5 }}>
            <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap">
              <Tooltip title="Día anterior">
                <IconButton
                  color="primary"
                  onClick={() => setFechaFiltro((prev) => shiftIsoDate(prev, -1))}
                  aria-label="Día anterior"
                >
                  <ChevronLeftIcon />
                </IconButton>
              </Tooltip>

              <TextField
                size="small"
                type="date"
                label="Fecha"
                value={fechaFiltro}
                onChange={(e) => setFechaFiltro(e.target.value)}
                slotProps={{ inputLabel: { shrink: true } }}
                sx={{ minWidth: 165 }}
              />

              <Tooltip title="Día siguiente">
                <IconButton
                  color="primary"
                  onClick={() => setFechaFiltro((prev) => shiftIsoDate(prev, 1))}
                  aria-label="Día siguiente"
                >
                  <ChevronRightIcon />
                </IconButton>
              </Tooltip>

              <Button
                size="small"
                variant={fechaFiltro === hoyIso ? 'contained' : 'outlined'}
                startIcon={<TodayIcon />}
                onClick={() => setFechaFiltro(hoyIso)}
              >
                Hoy
              </Button>
            </Stack>
            <Typography
              variant="caption"
              color="text.secondary"
              sx={{ mt: 0.5, display: 'block', textTransform: 'capitalize' }}
            >
              Mostrando: {formatReadableDate(fechaFiltro)}
            </Typography>
          </Grid>

          <Grid size={{ xs: 12, sm: 6, md: 3.5 }}>
            <FormControl fullWidth size="small">
              <InputLabel id="admin-horario-label">Horario</InputLabel>
              <Select
                labelId="admin-horario-label"
                value={horarioFiltro}
                label="Horario"
                onChange={(e) => setHorarioFiltro(e.target.value)}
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

          <Grid size={{ xs: 12, sm: 6, md: 3.5 }}>
            <FormControl fullWidth size="small">
              <InputLabel id="admin-estatus-label">Estatus</InputLabel>
              <Select
                labelId="admin-estatus-label"
                value={estatusFiltro}
                label="Estatus"
                onChange={(e) => setEstatusFiltro(e.target.value)}
              >
                <MenuItem value="todos">Todos</MenuItem>
                <MenuItem value="apartado">Apartado</MenuItem>
                <MenuItem value="en uso">En uso</MenuItem>
                <MenuItem value="devuelto">Devuelto</MenuItem>
              </Select>
            </FormControl>
          </Grid>
        </Grid>

        {/* Contador rápido por estatus para el día visible */}
        <Box sx={{ mt: 2.5, pt: 2, borderTop: '1px solid', borderColor: 'divider' }}>
          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            justifyContent="space-between"
            alignItems={{ xs: 'flex-start', sm: 'center' }}
            spacing={1.5}
          >
            <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
              {Object.entries(ESTATUS_CONFIG).map(([key, cfg]) => {
                const stat = resumenEstatus[key];
                const active = estatusFiltro === key;
                return (
                  <Chip
                    key={key}
                    clickable
                    color={cfg.color}
                    variant={active ? 'filled' : 'outlined'}
                    onClick={() => toggleChipEstatus(key)}
                    label={`${cfg.label}: ${stat.count} (${stat.equipos} equipos)`}
                  />
                );
              })}
            </Stack>

            {estatusFiltro !== 'todos' && (
              <Button size="small" onClick={() => setEstatusFiltro('todos')}>
                Ver todos los estatus
              </Button>
            )}
          </Stack>
        </Box>
      </Paper>

      <Paper elevation={1} sx={{ borderRadius: 2, overflow: 'hidden' }}>
        <TableContainer>
          <Table size="small">
            <TableHead>
              <TableRow sx={{ backgroundColor: '#FAFAFA' }}>
                <TableCell sx={{ fontWeight: 'bold' }}>Fecha</TableCell>
                <TableCell sx={{ fontWeight: 'bold' }}>Horario</TableCell>
                <TableCell sx={{ fontWeight: 'bold' }}>Profesor / Solicitante</TableCell>
                <TableCell sx={{ fontWeight: 'bold' }}>Carrito</TableCell>
                <TableCell align="center" sx={{ fontWeight: 'bold' }}>
                  Cantidad
                </TableCell>
                <TableCell sx={{ fontWeight: 'bold' }}>Estatus</TableCell>
                <TableCell align="right" sx={{ fontWeight: 'bold' }}>
                  Control de entrega / devolución
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filtrados.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} align="center" sx={{ py: 4 }}>
                    No hay solicitudes para los filtros seleccionados.
                  </TableCell>
                </TableRow>
              ) : (
                filtrados.map((row) => {
                  const cfg = ESTATUS_CONFIG[row.estatus] || ESTATUS_CONFIG.apartado;
                  return (
                    <TableRow key={row.id} hover>
                      <TableCell>{row.fecha}</TableCell>
                      <TableCell sx={{ whiteSpace: 'nowrap' }}>{row.horario}</TableCell>
                      <TableCell>
                        <Typography variant="body2" fontWeight="bold">
                          {row.solicitante}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {row.correo}
                        </Typography>
                      </TableCell>
                      <TableCell>{row.carroNombre}</TableCell>
                      <TableCell align="center">
                        <strong>{row.cantidad}</strong>
                      </TableCell>
                      <TableCell>
                        <Chip size="small" color={cfg.color} label={cfg.label} />
                      </TableCell>
                      <TableCell align="right">
                        <Stack direction="row" spacing={1} justifyContent="flex-end" flexWrap="wrap">
                          {row.estatus === 'apartado' && (
                            <Button
                              size="small"
                              variant="contained"
                              color="primary"
                              startIcon={<CheckCircleIcon />}
                              onClick={() => actualizarEstatusPrestamo(row.id, 'en uso')}
                            >
                              Confirmar entrega (En uso)
                            </Button>
                          )}
                          {row.estatus === 'en uso' && (
                            <Button
                              size="small"
                              variant="outlined"
                              color="success"
                              startIcon={<AssignmentReturnIcon />}
                              onClick={() => actualizarEstatusPrestamo(row.id, 'devuelto')}
                            >
                              Registrar devolución
                            </Button>
                          )}
                          {row.estatus === 'devuelto' && (
                            <Typography variant="caption" color="text.secondary">
                              Completado
                            </Typography>
                          )}
                        </Stack>
                      </TableCell>
                    </TableRow>
                  );
                })
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
    </Container>
  );
}