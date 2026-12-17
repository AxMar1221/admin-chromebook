import { createTheme } from '@mui/material/styles';

const theme  = createTheme({
    palette: {
        primary: {
            main: '#ff0000',
            contrastText: '#ffffff',
        },
        background: {
            default: '#f5f5f5',
            paper: '#ffffff',
        },
    },
    typography: {
        fontFamily: 'Roboto, Helvetica, Arial, sans-serif',
    },
});

export default theme;