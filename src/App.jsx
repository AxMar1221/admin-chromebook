import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { ThemeProvider, CssBaseline, Box } from '@mui/material';
import theme from './theme/theme';
import NavbarApp from './components/NavBarApp';
import { FooterApp } from './components/FooterApp';

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            minHeight: '100vh',
            width: '100%',
            backgroundColor: 'background.default',
          }}
        >
          <NavbarApp />

          {/* Body flexible (aquí irán las rutas/componentes) */}
          <Box component="main" sx={{ flexGrow: 1, p: 3 }} />

          <FooterApp />
        </Box>
      </BrowserRouter>
    </ThemeProvider>
  );
}