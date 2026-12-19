import { Navigate, Route, Routes } from 'react-router-dom';
import { Box, CircularProgress } from '@mui/material';
import Home from '../Pages/Home';
import Solicitud from '../Pages/Solicitud';
import Disponibilidad from '../Pages/Disponibilidad';
import Login from '../Pages/login';
import Administracion from '../Pages/Administracion';
import { useAuth } from '../Context/AuthContext';

export const PagesRouter = () => {
  const { isAdmin, authLoading, adminChecking } = useAuth();

  const adminElement =
    authLoading || adminChecking ? (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
        <CircularProgress />
      </Box>
    ) : isAdmin ? (
      <Administracion />
    ) : (
      <Navigate to="/login" replace />
    );

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/solicitud" element={<Solicitud />} />
      <Route path="/disponibilidad" element={<Disponibilidad />} />
      <Route path="/login" element={<Login />} />
      <Route path="/administracion" element={adminElement} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};