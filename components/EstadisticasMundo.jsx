"use client";

import { Box, Grid, Paper, Typography } from "@mui/material";
import AutoAwesomeRoundedIcon from "@mui/icons-material/AutoAwesomeRounded";
import LayersRoundedIcon from "@mui/icons-material/LayersRounded";
import BoltRoundedIcon from "@mui/icons-material/BoltRounded";

export default function EstadisticasMundo({
  escuelas = 0,
  niveles = 0,
  habilidadesKi = 0,
}) {
  const stats = [
    {
      label: "Escuelas / Pilares",
      value: escuelas,
      icon: <AutoAwesomeRoundedIcon color="primary" />,
    },
    {
      label: "Niveles de Dominio",
      value: niveles,
      icon: <LayersRoundedIcon color="primary" />,
    },
    {
      label: "Habilidades de Ki",
      value: habilidadesKi,
      icon: <BoltRoundedIcon color="primary" />,
    },
  ];

  return (
    <Grid container spacing={3} sx={{ mb: 5 }}>
      {stats.map((stat) => (
        <Grid key={stat.label} size={{ xs: 12, sm: 4 }}>
          <Paper
            elevation={0}
            sx={{
              p: 3,
              bgcolor: "rgba(255, 255, 255, 0.03)",
              border: "1px solid rgba(255, 255, 255, 0.1)",
              borderRadius: 3,
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
              {stat.icon}
              <Box>
                <Typography variant="h4" fontWeight="bold">
                  {stat.value}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {stat.label}
                </Typography>
              </Box>
            </Box>
          </Paper>
        </Grid>
      ))}
    </Grid>
  );
}