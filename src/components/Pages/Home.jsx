import React from 'react';
import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
  CardActions,
  Paper,
} from '@mui/material';
import AssignmentIcon from '@mui/icons-material/Assignment';
import DevicesIcon from '@mui/icons-material/Devices';
import LoginIcon from '@mui/icons-material/Login';
import { Link as RouterLink } from 'react-router-dom';
import heroImg from '../../assets/hero.png';

export default function Home() {
  return (
    <Container maxWidth="lg" sx={{ py: { xs: 3, md: 5 } }}>
      <Grid container spacing={3} alignItems="stretch">
        {/* Bloque Hero (ocupa las 12 columnas) */}
        <Grid item xs={12}>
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
              <Button
                component={RouterLink}
                to="/solicitud"
                variant="contained"
                size="large"
                startIcon={<AssignmentIcon />}
              >
                Solicitar Chromebook
              </Button>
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