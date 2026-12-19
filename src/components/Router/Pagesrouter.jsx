import { Navigate, Route, Routes } from 'react-router-dom';
import { Typography, Box } from '@mui/material';
import Home from '../Pages/Home';
import Solicitud from '../Pages/Solicitud';

export const PagesRouter = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/solicitud" element={<Solicitud />} />
      <Route
        path="/disponibilidad"
        element={
          <Box sx={{ p: 4 }}>
            <Typography variant="h5">Módulo de Disponibilidad (Próximamente)</Typography>
          </Box>
        }
      />
      <Route
        path="/login"
        element={
          <Box sx={{ p: 4 }}>
            <Typography variant="h5">Inicio de Sesión (Próximamente)</Typography>
          </Box>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};