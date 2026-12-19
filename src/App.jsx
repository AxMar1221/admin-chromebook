import { BrowserRouter } from 'react-router-dom';
import { ThemeProvider, CssBaseline } from '@mui/material';
import theme from './theme/theme';
import { RouterApp } from './Router/RouterApp';
import { AuthProvider } from './components/Context/AuthContext';
import './App.css';

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AuthProvider>
        <BrowserRouter>
          <RouterApp />
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
}