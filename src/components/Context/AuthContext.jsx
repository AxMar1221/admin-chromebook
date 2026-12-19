import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut,
} from 'firebase/auth';
import {
  addDoc,
  collection,
  doc,
  getDoc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
} from 'firebase/firestore';
import { auth, db, googleProvider } from '../../Firebase/firebaseConfig';
import { formatDisplayNameFromUser, getUserInitials } from '../../Firebase/userDisplay';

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

const AuthContext = createContext(null);

function extractPhotoUrl(firebaseUser) {
  if (!firebaseUser) return '';
  if (firebaseUser.photoURL) return firebaseUser.photoURL;
  const providerPhoto = firebaseUser.providerData?.find((p) => p?.photoURL)?.photoURL;
  return providerPhoto || '';
}

async function verifyAdminFromFirestoreRules(loansList) {
  // Verifica permiso real de `update` en /loans/{id} según las reglas publicadas en Firestore,
  // escribiendo exactamente el mismo estatus actual (sin mutar el estado lógico).
  const sampleLoan = loansList?.[0];
  if (!sampleLoan?.id) return false;

  try {
    const ref = doc(db, 'loans', sampleLoan.id);
    const snap = await getDoc(ref);
    if (!snap.exists()) return false;

    await updateDoc(ref, {
      estatus: snap.data().estatus,
    });
    return true;
  } catch (err) {
    if (err?.code === 'permission-denied') {
      return false;
    }
    return false;
  }
}

export const AuthProvider = ({ children }) => {
  const [firebaseUser, setFirebaseUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [adminChecking, setAdminChecking] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [authError, setAuthError] = useState('');
  const [prestamos, setPrestamos] = useState([]);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (currentUser) => {
      setAuthError('');
      setIsAdmin(false);

      if (!currentUser) {
        setFirebaseUser(null);
        setAuthLoading(false);
        return;
      }

      const email = (currentUser.email || '').toLowerCase();
      if (!email.endsWith('@upaep.mx')) {
        await signOut(auth);
        setFirebaseUser(null);
        setAuthError('Solo se permiten cuentas institucionales @upaep.mx.');
        setAuthLoading(false);
        return;
      }

      setFirebaseUser(currentUser);
      setAuthLoading(false);
    });

    return () => unsub();
  }, []);

  useEffect(() => {
    if (!firebaseUser) {
      setPrestamos([]);
      setIsAdmin(false);
      return;
    }

    const q = query(collection(db, 'loans'), orderBy('createdAt', 'desc'));
    const unsub = onSnapshot(
      q,
      async (snapshot) => {
        const rows = snapshot.docs.map((d) => ({
          id: d.id,
          ...d.data(),
        }));
        setPrestamos(rows);

        if (rows.length > 0) {
          setAdminChecking(true);
          const allowed = await verifyAdminFromFirestoreRules(rows);
          setIsAdmin(allowed);
          setAdminChecking(false);
        } else {
          setIsAdmin(false);
        }
      },
      () => {
        setPrestamos([]);
        setIsAdmin(false);
        setAdminChecking(false);
      }
    );

    return () => unsub();
  }, [firebaseUser]);

  const user = useMemo(() => {
    if (!firebaseUser) return null;
    const displayName = formatDisplayNameFromUser(firebaseUser);
    return {
      uid: firebaseUser.uid,
      displayName,
      initials: getUserInitials(displayName),
      photoURL: extractPhotoUrl(firebaseUser),
      role: isAdmin ? 'Administrador' : 'Usuario',
    };
  }, [firebaseUser, isAdmin]);

  const isAuthenticated = Boolean(user);

  const loginWithGoogle = async () => {
    setAuthError('');
    const result = await signInWithPopup(auth, googleProvider);
    const email = (result.user.email || '').toLowerCase();
    if (!email.endsWith('@upaep.mx')) {
      await signOut(auth);
      const err = new Error('Solo se permiten cuentas institucionales @upaep.mx.');
      setAuthError(err.message);
      throw err;
    }
    return result.user;
  };

  const logout = async () => {
    setAuthError('');
    setIsAdmin(false);
    await signOut(auth);
  };

  const agregarPrestamo = async (nuevo) => {
    if (!firebaseUser) {
      throw new Error('Debes iniciar sesión con tu correo @upaep.mx.');
    }

    const solicitante = user?.displayName || formatDisplayNameFromUser(firebaseUser);

    await addDoc(collection(db, 'loans'), {
      uid: firebaseUser.uid,
      solicitante,
      photoURL: extractPhotoUrl(firebaseUser),
      carroId: nuevo.carroId,
      carroNombre: nuevo.carroNombre,
      cantidad: Number(nuevo.cantidad),
      fecha: nuevo.fecha,
      horario: nuevo.horario,
      motivo: nuevo.motivo || '',
      estatus: 'apartado',
      createdAt: serverTimestamp(),
    });
  };

  const actualizarEstatusPrestamo = async (id, nuevoEstatus) => {
    if (!isAdmin) {
      throw new Error('No tienes permisos de administración para modificar préstamos.');
    }
    await updateDoc(doc(db, 'loans', id), {
      estatus: nuevoEstatus,
      updatedAt: serverTimestamp(),
    });
  };

  const value = {
    user,
    authLoading,
    adminChecking,
    authError,
    isAuthenticated,
    isAdmin,
    prestamos,
    loginWithGoogle,
    logout,
    agregarPrestamo,
    actualizarEstatusPrestamo,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth debe usarse dentro de AuthProvider');
  return ctx;
};