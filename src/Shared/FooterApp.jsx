import { Avatar, Box, IconButton, Link, Typography } from '@mui/material';
import { GitHub, WhatsApp } from '@mui/icons-material';

export const FooterApp = () => {
  const currentYear = new Date().getFullYear();

  return (
    <Box
      component="footer"
      sx={{
        width: '100%',
        mt: 'auto', // Empuja el footer siempre al fondo
        py: 1.5,
        px: 2,
        backgroundColor: 'primary.main',
        color: 'primary.contrastText',
        display: 'flex',
        flexDirection: { xs: 'column', sm: 'row' },
        alignItems: 'center',
        justifyContent: 'center',
        gap: { xs: 1, sm: 3 },
      }}
    >
      {/* Avatar y nombre */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        <Avatar
          src="https://avatars.githubusercontent.com/u/85906328?v=4"
          alt="avatar-github"
          sx={{ width: 32, height: 32, border: '1px solid rgba(255,255,255,0.6)' }}
        />
        <Typography variant="body2" fontWeight="medium">
            Profe Tachi
        </Typography>
      </Box>

      {/* Derechos reservados */}
      <Typography variant="body2" align="center" sx={{ opacity: 0.9 }}>
        &copy; {currentYear} Todos los derechos reservados.
      </Typography>

      {/* Íconos sociales */}
      <Box sx={{ display: 'flex', alignItems: 'center' }}>
        <Link
          href="https://github.com/AxMar1221"
          target="_blank"
          rel="noopener noreferrer"
          sx={{ color: 'inherit' }}
        >
          <IconButton aria-label="GitHub" size="small" sx={{ color: 'inherit' }}>
            <GitHub fontSize="small" />
          </IconButton>
        </Link>
        {/* cambiar por link a google chat */}
        {/* <Link
          href="https://wa.me/522222592173?text=Hola%20Tachi%20quiero%20ponerme%20en%20contacto%20contigo"
          target="_blank"
          rel="noopener noreferrer"
          sx={{ ml: 0.5, color: 'inherit' }}
        >
          <IconButton aria-label="WhatsApp" size="small" sx={{ color: '#FFFFFF' }}>
            <WhatsApp fontSize="small" />
          </IconButton>
        </Link> */}
      </Box>
    </Box>
  );
};