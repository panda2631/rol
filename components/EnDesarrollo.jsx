"use client";

import Link from "next/link";
import { Box, Button, Paper, Stack, Typography } from "@mui/material";
import ConstructionRoundedIcon from "@mui/icons-material/ConstructionRounded";
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";

export default function EnDesarrollo({
  titulo = "Sección en desarrollo",
  descripcion = "Estamos trabajando en el contenido y las reglas de este módulo para Crónicas de Aeteria.",
}) {
  return (
    <Box
      sx={{
        minHeight: "65vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        px: 2,
      }}
    >
      <Paper
        elevation={0}
        sx={{
          maxWidth: 520,
          width: "100%",
          p: { xs: 3, sm: 5 },
          textAlign: "center",
          bgcolor: "rgba(255, 255, 255, 0.03)",
          border: "1px solid rgba(255, 255, 255, 0.1)",
          borderRadius: 3,
        }}
      >
        <Stack spacing={2.5} alignItems="center">
          <Box
            sx={{
              width: 56,
              height: 56,
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              bgcolor: "rgba(255, 255, 255, 0.06)",
              color: "primary.main",
            }}
          >
            <ConstructionRoundedIcon fontSize="large" />
          </Box>

          <Typography variant="h5" component="h1" fontWeight="bold">
            {titulo}
          </Typography>

          <Typography variant="body1" color="text.secondary">
            {descripcion}
          </Typography>

          <Button
            component={Link}
            href="/"
            variant="contained"
            startIcon={<ArrowBackRoundedIcon />}
            sx={{ mt: 1 }}
          >
            Volver al inicio
          </Button>
        </Stack>
      </Paper>
    </Box>
  );
}