import React, { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Box,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import LaptopChromebookIcon from '@mui/icons-material/LaptopChromebook';
import { Link as RouterLink, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../components/Context/AuthContext';

const navItems = [
  { label: 'Inicio', path: '/' },
  { label: 'Solicitud', path: '/solicitud' },
  { label: 'Disponibilidad', path: '/disponibilidad' },
];

export const NavBarApp = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { isAuthenticated, isAdmin, logout } = useAuth();

  const itemsVisibles = isAdmin
    ? [...navItems, { label: 'Administración', path: '/administracion' }]
    : navItems;

  const handleDrawerToggle = () => {
    setMobileOpen((prev) => !prev);
  };

  const handleAuthAction = () => {
    if (isAuthenticated) {
      logout();
      navigate('/');
    } else {
      navigate('/login');
    }
  };

  const drawer = (
    <Box onClick={handleDrawerToggle} sx={{ textAlign: 'center' }}>
      <Typography variant="subtitle1" sx={{ my: 2, fontWeight: 'bold', color: 'primary.main' }}>
        Chromebooks
      </Typography>
      <List>
        {itemsVisibles.map((item) => (
          <ListItem key={item.label} disablePadding>
            <ListItemButton
              component={RouterLink}
              to={item.path}
              selected={location.pathname === item.path}
              sx={{ textAlign: 'center' }}
            >
              <ListItemText primary={item.label} />
            </ListItemButton>
          </ListItem>
        ))}
        <ListItem disablePadding>
          <ListItemButton
            onClick={handleAuthAction}
            sx={{ textAlign: 'center', color: 'primary.main', fontWeight: 'bold' }}
          >
            <ListItemText primary={isAuthenticated ? 'Cerrar sesión' : 'Iniciar sesión'} />
          </ListItemButton>
        </ListItem>
      </List>
    </Box>
  );

  return (
    <>
      <AppBar position="sticky" color="primary" elevation={2} sx={{ width: '100%' }}>
        <Toolbar
          disableGutters
          sx={{
            px: { xs: 1.5, md: 3 },
            minHeight: '50px !important',
            height: 50,
          }}
        >
          <IconButton
            color="inherit"
            aria-label="abrir menú"
            edge="start"
            onClick={handleDrawerToggle}
            sx={{ mr: 1, display: { md: 'none' }, p: 0.5 }}
          >
            <MenuIcon fontSize="small" />
          </IconButton>

          <LaptopChromebookIcon sx={{ mr: 1, fontSize: 22 }} />
          <Typography
            variant="subtitle1"
            component={RouterLink}
            to="/"
            sx={{
              flexGrow: 1,
              color: 'inherit',
              textDecoration: 'none',
              fontWeight: 'bold',
              fontSize: { xs: '0.95rem', md: '1.05rem' },
              lineHeight: 1,
              whiteSpace: 'nowrap',
            }}
          >
            Préstamo de Chromebooks
          </Typography>

          <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', gap: 1 }}>
            {itemsVisibles.map((item) => (
              <Button
                key={item.label}
                component={RouterLink}
                to={item.path}
                color="inherit"
                size="small"
                sx={{
                  fontSize: '0.82rem',
                  py: 0.5,
                  px: 1.2,
                  minHeight: 32,
                  fontWeight: location.pathname === item.path ? 'bold' : 'normal',
                  borderBottom:
                    location.pathname === item.path ? '2px solid white' : '2px solid transparent',
                  borderRadius: 0,
                }}
              >
                {item.label}
              </Button>
            ))}

            <Button
              onClick={handleAuthAction}
              variant="outlined"
              color="inherit"
              size="small"
              sx={{
                ml: 1.5,
                py: 0.35,
                px: 1.5,
                fontSize: '0.8rem',
                borderColor: 'rgba(255,255,255,0.7)',
              }}
            >
              {isAuthenticated ? 'Cerrar sesión' : 'Iniciar sesión'}
            </Button>
          </Box>
        </Toolbar>
      </AppBar>

      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: 'block', md: 'none' },
          '& .MuiDrawer-paper': { boxSizing: 'border-box', width: 240 },
        }}
      >
        {drawer}
      </Drawer>
    </>
  );
};

export default NavBarApp;