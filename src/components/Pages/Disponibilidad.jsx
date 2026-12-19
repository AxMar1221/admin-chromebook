import React, { useMemo, useState } from 'react';
import {
  Box,
  Container,
  Paper,
  Typography,
  Grid,
  Card,
  CardContent,
  Chip,
  TextField,
  Button,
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
  ToggleButton,
  ToggleButtonGroup,
  Stack,
  Divider,
} from '@mui/material';
import LaptopChromebookIcon from '@mui/icons-material/LaptopChromebook';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import TodayIcon from '@mui/icons-material/Today';

const CARRITOS = [
  {
    id: 'carro-1',
    nombre: 'Carro 1',
    modelo: 'Asus',
    total: 32,
    detalle: '32 Asus',
  },
  {
    id: 'carro-2',
    nombre: 'Carro 2',
    modelo: 'Asus',
    total: 30,
    detalle: '30 Asus',
  },
  {
    id: 'carro-3',
    nombre: 'Carro 3',
    modelo: 'Mixto',
    total: 31,
    detalle: '25 Lenovo · 6 Asus',
  },
  {
    id: 'carro-4',
    nombre: 'Carro 4',
    modelo: 'HP',
    total: 33,
    detalle: '33 HP',
  },
];

const TOTAL_GENERAL = CARRITOS.reduce((acc, c) => acc + c.total, 0); // 126

const HORARIOS = [
  '07:00 - 07:50',
  '07:50 - 08:40',
  '09:10 - 10:00',
  '10:00 - 10:50',
  '11:20 - 12:10',
  '12:10 - 13:00',
  '13:20 - 14:10',
  '14:10 - 15:00',
];

const DIAS_CORTOS = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie'];
const DIAS_LARGOS = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes'];

function getMonday(dateStr) {
  const [y, m, d] = dateStr.split('-').map(Number);
  const date = new Date(y, m - 1, d);
  const day = date.getDay();
  const diff = day === 0 ? -6 : 1 - day;
  date.setDate(date.getDate() + diff);
  return date;
}

function addDays(date, days) {
  const copy = new Date(date);
  copy.setDate(copy.getDate() + days);
  return copy;
}

function toIsoDate(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function formatShortDate(date) {
  const d = date.getDate();
  const m = date.getMonth() + 1;
  return `${d}/${m}`;
}

// Sin simulación: hasta conectar Firestore, no hay préstamos activos registrados
function getDisponibilidadPorCarro(carroFilter, reservas = []) {
  const calcularOcupadas = (carroId) =>
    reservas
      .filter((r) => r.carroId === carroId)
      .reduce((acc, r) => acc + (Number(r.cantidad) || 0), 0);

  if (carroFilter === 'todos') {
    const ocupadas = CARRITOS.reduce((acc, c) => acc + calcularOcupadas(c.id), 0);
    return { ocupadas, total: TOTAL_GENERAL };
  }

  const carro = CARRITOS.find((c) => c.id === carroFilter);
  if (!carro) return { ocupadas: 0, total: 0 };

  return { ocupadas: calcularOcupadas(carro.id), total: carro.total };
}

function getToneByAvailability(libres, total) {
  if (total === 0) return { bg: '#F5F5F5', color: '#424242' };
  const ratio = libres / total;
  if (libres === 0) return { bg: '#FDECEC', color: '#B71C1C' };
  if (ratio < 0.35) return { bg: '#FFF8E1', color: '#8D6E00' };
  return { bg: '#E8F5E9', color: '#1B5E20' };
}

function WeekMatrix({ titulo, mondayDate, carroFilter, selectedCell, onSelectCell }) {
  const days = useMemo(
    () => Array.from({ length: 5 }, (_, idx) => addDays(mondayDate, idx)),
    [mondayDate]
  );

  return (
    <Paper elevation={1} sx={{ borderRadius: 2, overflow: 'hidden', border: '1px solid #222' }}>
      <Box
        sx={{
          py: 1,
          px: 2,
          backgroundColor: '#FFFFFF',
          borderBottom: '2px solid #111',
          textAlign: 'center',
        }}
      >
        <Typography variant="h6" fontWeight={900} letterSpacing={0.5}>
          {titulo}
        </Typography>
      </Box>

      <TableContainer sx={{ overflowX: 'auto' }}>
        <Table size="small" sx={{ borderCollapse: 'collapse', minWidth: 520 }}>
          <TableHead>
            <TableRow>
              <TableCell
                sx={{
                  fontWeight: 'bold',
                  border: '1px solid #222',
                  backgroundColor: '#FAFAFA',
                  width: 120,
                }}
              >
                Horario
              </TableCell>
              {days.map((date, idx) => {
                const iso = toIsoDate(date);
                return (
                  <TableCell
                    key={iso}
                    align="center"
                    sx={{
                      backgroundColor: '#2E9E5B',
                      color: '#FFFFFF',
                      fontWeight: 'bold',
                      border: '1px solid #222',
                      py: 0.75,
                      px: 0.5,
                      lineHeight: 1.2,
                    }}
                  >
                    <Typography variant="caption" display="block" fontWeight="bold">
                      {DIAS_LARGOS[idx]}
                    </Typography>
                    <Typography variant="caption" sx={{ opacity: 0.95 }}>
                      {formatShortDate(date)}
                    </Typography>
                  </TableCell>
                );
              })}
            </TableRow>
          </TableHead>

          <TableBody>
            {HORARIOS.map((horario, slotIdx) => {
              const needsBreakAfter = slotIdx === 1 || slotIdx === 3 || slotIdx === 5;
              const isAltRow = slotIdx % 2 === 1;

              return (
                <React.Fragment key={horario}>
                  <TableRow>
                    <TableCell
                      sx={{
                        fontWeight: 700,
                        fontSize: '0.78rem',
                        border: '1px solid #222',
                        backgroundColor: isAltRow ? '#EEF8F1' : '#FFFFFF',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {horario}
                    </TableCell>

                    {days.map((date, dayIdx) => {
                      const iso = toIsoDate(date);
                      const { ocupadas, total } = getDisponibilidadPorCarro(carroFilter);
                      const libres = Math.max(0, total - ocupadas);
                      const tone = getToneByAvailability(libres, total);
                      const isSelected =
                        selectedCell.isoDate === iso && selectedCell.slotIndex === slotIdx;

                      return (
                        <TableCell
                          key={`${iso}-${slotIdx}`}
                          align="center"
                          onClick={() =>
                            onSelectCell({
                              isoDate: iso,
                              slotIndex: slotIdx,
                              labelDia: `${DIAS_CORTOS[dayIdx]} ${formatShortDate(date)}`,
                              horario,
                            })
                          }
                          sx={{
                            cursor: 'pointer',
                            border: isSelected ? '2px solid #E60000' : '1px solid #222',
                            backgroundColor: isSelected ? '#FFE5E5' : tone.bg,
                            color: tone.color,
                            fontWeight: 700,
                            fontSize: '0.85rem',
                            py: 0.85,
                            transition: 'transform 0.1s ease',
                            '&:hover': {
                              filter: 'brightness(0.96)',
                              transform: 'scale(1.02)',
                            },
                          }}
                        >
                          {libres}
                        </TableCell>
                      );
                    })}
                  </TableRow>

                  {needsBreakAfter && (
                    <TableRow sx={{ height: 10, backgroundColor: '#F5F5F5' }}>
                      <TableCell colSpan={6} sx={{ p: 0, border: '1px solid #222' }} />
                    </TableRow>
                  )}
                </React.Fragment>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>
    </Paper>
  );
}

export default function Disponibilidad() {
  const hoyIso = useMemo(() => toIsoDate(new Date()), []);
  const [fechaBase, setFechaBase] = useState(hoyIso);
  const [carroFilter, setCarroFilter] = useState('todos');
  const [vistaModo, setVistaModo] = useState('semanas');
  const [slotSeleccionado, setSlotSeleccionado] = useState(0);

  const mondayActual = useMemo(() => getMonday(fechaBase), [fechaBase]);
  const mondayProxima = useMemo(() => addDays(mondayActual, 7), [mondayActual]);

  const [selectedCell, setSelectedCell] = useState({
    isoDate: hoyIso,
    slotIndex: 0,
    labelDia: 'Hoy',
    horario: HORARIOS[0],
  });

  const moverSemana = (deltaDays) => {
    const next = addDays(mondayActual, deltaDays);
    setFechaBase(toIsoDate(next));
  };

  const activeIso = vistaModo === 'dia' ? fechaBase : selectedCell.isoDate;
  const activeSlot = vistaModo === 'dia' ? slotSeleccionado : selectedCell.slotIndex;

  const resumenCarros = useMemo(() => {
    return CARRITOS.map((carro) => {
      const { ocupadas, total } = getDisponibilidadPorCarro(carro.id);
      const libres = Math.max(0, total - ocupadas);
      return { ...carro, ocupadas, libres };
    });
  }, []);

  const totalLibresActivos = resumenCarros.reduce((acc, c) => acc + c.libres, 0);
  const totalOcupadosActivos = resumenCarros.reduce((acc, c) => acc + c.ocupadas, 0);

  return (
    <Container maxWidth="xl" sx={{ py: { xs: 3, md: 4 } }}>
      <Paper elevation={1} sx={{ p: { xs: 2, md: 3 }, borderRadius: 2, mb: 3 }}>
        <Stack
          direction={{ xs: 'column', md: 'row' }}
          justifyContent="space-between"
          alignItems={{ xs: 'flex-start', md: 'center' }}
          spacing={2}
        >
          <Box>
            <Stack direction="row" alignItems="center" spacing={1}>
              <LaptopChromebookIcon color="primary" />
              <Typography variant="h5" component="h1" fontWeight="bold">
                Disponibilidad de Chromebooks
              </Typography>
            </Stack>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
              Inventario total: <strong>{TOTAL_GENERAL} equipos</strong> en 4 carritos (sin préstamos
              simulados; listo para conectar a Firebase).
            </Typography>
          </Box>

          <ToggleButtonGroup
            exclusive
            size="small"
            value={vistaModo}
            onChange={(_, val) => val && setVistaModo(val)}
          >
            <ToggleButton value="semanas">Semanas (Vista inicial)</ToggleButton>
            <ToggleButton value="dia">Por día</ToggleButton>
          </ToggleButtonGroup>
        </Stack>

        <Divider sx={{ my: 2 }} />

        <Grid container spacing={2} alignItems="center">
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <TextField
              fullWidth
              size="small"
              type="date"
              label="Ir a fecha (calendario)"
              value={fechaBase}
              onChange={(e) => {
                if (!e.target.value) return;
                setFechaBase(e.target.value);
                setSelectedCell((prev) => ({ ...prev, isoDate: e.target.value }));
              }}
              slotProps={{ inputLabel: { shrink: true } }}
            />
          </Grid>

          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <FormControl fullWidth size="small">
              <InputLabel id="carro-filter-label">Filtrar tabla por carrito</InputLabel>
              <Select
                labelId="carro-filter-label"
                value={carroFilter}
                label="Filtrar tabla por carrito"
                onChange={(e) => setCarroFilter(e.target.value)}
              >
                <MenuItem value="todos">Todos los carros ({TOTAL_GENERAL})</MenuItem>
                {CARRITOS.map((c) => (
                  <MenuItem key={c.id} value={c.id}>
                    {c.nombre} — {c.detalle} ({c.total})
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>

          {vistaModo === 'dia' && (
            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
              <FormControl fullWidth size="small">
                <InputLabel id="horario-label">Horario</InputLabel>
                <Select
                  labelId="horario-label"
                  value={slotSeleccionado}
                  label="Horario"
                  onChange={(e) => setSlotSeleccionado(Number(e.target.value))}
                >
                  {HORARIOS.map((h, idx) => (
                    <MenuItem key={h} value={idx}>
                      {h}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
          )}

          <Grid size={{ xs: 12, md: vistaModo === 'dia' ? 3 : 6 }}>
            <Stack direction="row" spacing={1} flexWrap="wrap" justifyContent={{ md: 'flex-end' }}>
              <Button
                size="small"
                variant="outlined"
                startIcon={<ChevronLeftIcon />}
                onClick={() => moverSemana(-7)}
              >
                Anterior
              </Button>
              <Button
                size="small"
                variant="outlined"
                startIcon={<TodayIcon />}
                onClick={() => {
                  setFechaBase(hoyIso);
                  setSelectedCell({
                    isoDate: hoyIso,
                    slotIndex: 0,
                    labelDia: 'Hoy',
                    horario: HORARIOS[0],
                  });
                }}
              >
                Hoy
              </Button>
              <Button
                size="small"
                variant="outlined"
                endIcon={<ChevronRightIcon />}
                onClick={() => moverSemana(7)}
              >
                Siguiente
              </Button>
            </Stack>
          </Grid>
        </Grid>
      </Paper>

      <Box sx={{ mb: 3 }}>
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          justifyContent="space-between"
          alignItems={{ xs: 'flex-start', sm: 'center' }}
          spacing={1}
          sx={{ mb: 1.5 }}
        >
          <Stack direction="row" alignItems="center" spacing={1} flexWrap="wrap">
            <CalendarMonthIcon fontSize="small" color="primary" />
            <Typography variant="subtitle1" fontWeight="bold">
              Estado por carrito — {activeIso} · {HORARIOS[activeSlot]}
            </Typography>
          </Stack>
          <Stack direction="row" spacing={1}>
            <Chip color="success" variant="outlined" label={`Libres: ${totalLibresActivos}`} />
            <Chip color="error" variant="outlined" label={`Ocupadas: ${totalOcupadosActivos}`} />
          </Stack>
        </Stack>

        <Grid container spacing={2}>
          {resumenCarros.map((carro) => (
            <Grid key={carro.id} size={{ xs: 12, sm: 6, md: 3 }}>
              <Card
                variant="outlined"
                sx={{
                  height: '100%',
                  borderColor: carroFilter === carro.id ? 'primary.main' : 'divider',
                  borderWidth: carroFilter === carro.id ? 2 : 1,
                }}
              >
                <CardContent>
                  <Stack direction="row" justifyContent="space-between" alignItems="center">
                    <Typography variant="subtitle1" fontWeight="bold">
                      {carro.nombre}
                    </Typography>
                    <Chip size="small" label={`Total: ${carro.total}`} />
                  </Stack>
                  <Typography variant="caption" color="text.secondary" display="block" sx={{ mb: 1.5 }}>
                    {carro.detalle}
                  </Typography>
                  <Stack direction="row" spacing={1}>
                    <Chip
                      size="small"
                      color="success"
                      label={`${carro.libres} libres`}
                      sx={{ flex: 1 }}
                    />
                    <Chip
                      size="small"
                      color="error"
                      variant="outlined"
                      label={`${carro.ocupadas} ocupadas`}
                      sx={{ flex: 1 }}
                    />
                  </Stack>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>

      {vistaModo === 'semanas' ? (
        <Grid container spacing={3}>
          <Grid size={{ xs: 12, xl: 6 }}>
            <WeekMatrix
              titulo="SEMANA ACTUAL"
              mondayDate={mondayActual}
              carroFilter={carroFilter}
              selectedCell={selectedCell}
              onSelectCell={setSelectedCell}
            />
          </Grid>
          <Grid size={{ xs: 12, xl: 6 }}>
            <WeekMatrix
              titulo="PRÓXIMA SEMANA"
              mondayDate={mondayProxima}
              carroFilter={carroFilter}
              selectedCell={selectedCell}
              onSelectCell={setSelectedCell}
            />
          </Grid>
        </Grid>
      ) : (
        <Paper elevation={1} sx={{ p: 2.5, borderRadius: 2 }}>
          <Typography variant="h6" fontWeight="bold" gutterBottom>
            Disponibilidad del día {fechaBase} por horario
          </Typography>
          <TableContainer>
            <Table size="small">
              <TableHead>
                <TableRow>
                  <TableCell sx={{ fontWeight: 'bold' }}>Horario</TableCell>
                  {CARRITOS.map((c) => (
                    <TableCell key={c.id} align="center" sx={{ fontWeight: 'bold' }}>
                      {c.nombre} ({c.total})
                    </TableCell>
                  ))}
                  <TableCell align="center" sx={{ fontWeight: 'bold' }}>
                    Total libre
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {HORARIOS.map((horario, idx) => {
                  const filas = CARRITOS.map((c) => {
                    const { ocupadas, total } = getDisponibilidadPorCarro(c.id);
                    return { id: c.id, libres: Math.max(0, total - ocupadas), ocupadas, total };
                  });
                  const sumaLibres = filas.reduce((acc, f) => acc + f.libres, 0);

                  return (
                    <TableRow
                      key={horario}
                      hover
                      selected={idx === slotSeleccionado}
                      onClick={() => setSlotSeleccionado(idx)}
                      sx={{ cursor: 'pointer' }}
                    >
                      <TableCell sx={{ fontWeight: 600 }}>{horario}</TableCell>
                      {filas.map((f) => (
                        <TableCell key={f.id} align="center">
                          <strong>{f.libres}</strong> libres / {f.ocupadas} ocup.
                        </TableCell>
                      ))}
                      <TableCell align="center">
                        <Chip
                          size="small"
                          color={sumaLibres > 0 ? 'success' : 'error'}
                          label={`${sumaLibres} / ${TOTAL_GENERAL}`}
                        />
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>
      )}
    </Container>
  );
}