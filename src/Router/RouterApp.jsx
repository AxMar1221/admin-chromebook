import { Box } from '@mui/material';
import { Route, Routes } from 'react-router-dom';
import { PagesRouter } from '../Components/Router/PagesRouter';

import { FooterApp } from '../Shared';
import NavbarApp from '../Shared/NavBarApp';

export const RouterApp = () => {
  return (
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
      <Box component="main" sx={{ flexGrow: 1, width: '100%' }}>
        <Routes>
          <Route path="/*" element={<PagesRouter />} />
        </Routes>
      </Box>
      <FooterApp />
    </Box>
  );
};