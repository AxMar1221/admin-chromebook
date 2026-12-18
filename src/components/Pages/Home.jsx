import React from 'react';
import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Paper,
} from '@mui/material';
import AssignmentIcon from '@mui/icons-material/Assignment';
import LaptopChromebookIcon from '@mui/icons-material/LaptopChromebook';
import { Link as RouterLink } from 'react-router-dom';
import heroImg from '../../assets/hero.png';

export default function Home() {
  return (
    <Container maxWidth="lg" sx={{ py: { xs: 3, md: 5 } }}>
      <Grid container spacing={3} alignItems="stretch">
        {/* Bloque Hero (ocupa las 12 columnas) */}
        <Grid size={{ xs: 12 }}>
          <Paper
            elevation={1}
            sx={{
              p: { xs: 2.5, md: 4 },
              borderRadius: 2,
              backgroundColor: 'background.paper',
              display: 'flex',
              flexDirection: { xs: 'column', md: 'row' },
              alignItems: 'center',
              gap: 3,
            }}
          >
            <Box sx={{ flex: { md: 7 } }}>
              <Typography variant="h4" component="h1" gutterBottom fontWeight="bold">
                Control y Préstamo de Chromebooks
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
                Consulta la disponibilidad de equipos, solicita un Chromebook de forma ágil y lleva el
                control de préstamos y devoluciones desde tu computadora o celular.
              </Typography>


<Box
  sx={{
    display: 'flex',
    flexDirection: { xs: 'column', sm: 'row' },
    alignItems: 'stretch',
    gap: 2,
    width: '100%',
  }}
>
  <Button
    component={RouterLink}
    to="/solicitud"
    variant="outlined"
    size="large"
    startIcon={<AssignmentIcon />}
    sx={{
      flex: { sm: '1 1 0' },
      minHeight: 48,
      whiteSpace: 'nowrap',
    }}
  >
    Solicitar Chromebook
  </Button>

  <Button
    component={RouterLink}
    to="/disponibilidad"
    variant="outlined"
    size="large"
    startIcon={<LaptopChromebookIcon />}
    sx={{
      flex: { sm: '1 1 0' },
      minHeight: 48,
      whiteSpace: 'nowrap',
    }}
  >
    Disponibilidad de Chromebook
  </Button>
</Box>
            </Box>

            <Box sx={{ flex: { md: 5 }, textAlign: 'center', width: '100%' }}>
              <Box
                component="img"
                src={heroImg}
                alt="Chromebooks escolares"
                sx={{
                  width: '100%',
                  maxHeight: 260,
                  objectFit: 'contain',
                  borderRadius: 1,
                }}
              />
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
}