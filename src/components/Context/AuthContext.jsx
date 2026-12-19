import React, { createContext, useContext, useMemo, useState } from 'react';

export const ADMIN_EMAILS = [
  'mario.hernandezramirez@upaep.mx',
  'liliana.adame@upaep.mx',
];

export const HORARIOS_PRESTAMO = [
  '07:00 - 07:50',
  '07:50 - 08:40',
  '09:10 - 10:00',
  '10:00 - 10:50',
  '11:20 - 12:10',
  '12:10 - 13:00',
  '13:20 - 14:10',
  '14:10 - 15:00',
];

const hoyIso = new Date().toISOString().split('T')[0];

const PRESTAMOS_INICIALES = [
  {
    id: 'req-1',
    solicitante: 'Profe. Carlos Méndez',
    correo: 'carlos.mendez@upaep.mx',
    rol: 'Profesor',
    carroId: 'carro-1',
    carroNombre: 'Carro 1 (Asus)',
    cantidad: 12,
    fecha: hoyIso,
    horario: '07:50 - 08:40',
    motivo: 'Laboratorio de algoritmos - Salón 201',
    estatus: 'apartado', // 'apartado' | 'en uso' | 'devuelto'
  },
  {
    id: 'req-2',
    solicitante: 'Mtra. Sofía Ruiz',
    correo: 'sofia.ruiz@upaep.mx',
    rol: 'Profesor',
    carroId: 'carro-3',
    carroNombre: 'Carro 3 (25 Lenovo · 6 Asus)',
    cantidad: 8,
    fecha: hoyIso,
    horario: '11:20 - 12:10',
    motivo: 'Diseño de prototipos',
    estatus: 'en uso',
  },
];

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [prestamos, setPrestamos] = useState(PRESTAMOS_INICIALES);

  const isAuthenticated = Boolean(user);
  const isAdmin = useMemo(() => {
    if (!user?.email) return false;
    return ADMIN_EMAILS.includes(user.email.trim().toLowerCase());
  }, [user]);

  // Simulación de login Google UPAEP (luego se reemplaza por signInWithPopup de Firebase)
  const loginWithEmail = ({ name, email, role = 'Usuario' }) => {
    const normalizedEmail = email.trim().toLowerCase();
    setUser({
      name: name.trim() || normalizedEmail.split('@')[0],
      email: normalizedEmail,
      role: ADMIN_EMAILS.includes(normalizedEmail) ? 'Administrador' : role,
    });
  };

  const logout = () => {
    setUser(null);
  };

  const actualizarEstatusPrestamo = (id, nuevoEstatus) => {
    setPrestamos((prev) =>
      prev.map((item) => (item.id === id ? { ...item, estatus: nuevoEstatus } : item))
    );
  };

  const agregarPrestamo = (nuevo) => {
    setPrestamos((prev) => [
      {
        id: `req-${Date.now()}`,
        estatus: 'apartado',
        ...nuevo,
      },
      ...prev,
    ]);
  };

  const value = {
    user,
    isAuthenticated,
    isAdmin,
    prestamos,
    loginWithEmail,
    logout,
    actualizarEstatusPrestamo,
    agregarPrestamo,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth debe usarse dentro de AuthProvider');
  return ctx;
};