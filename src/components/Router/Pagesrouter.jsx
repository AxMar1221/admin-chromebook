import { Navigate, Route, Routes } from 'react-router-dom';
import Home from '../Pages/Home';
import Solicitud from '../Pages/Solicitud';
import Disponibilidad from '../Pages/Disponibilidad';
import Login from '../Pages/login';
import Administracion from '../Pages/Administracion';
import { useAuth } from '../Context/AuthContext';

export const PagesRouter = () => {
  const { isAdmin } = useAuth();

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/solicitud" element={<Solicitud />} />
      <Route path="/disponibilidad" element={<Disponibilidad />} />
      <Route path="/login" element={<Login />} />
      <Route
        path="/administracion"
        element={isAdmin ? <Administracion /> : <Navigate to="/login" replace />}
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};