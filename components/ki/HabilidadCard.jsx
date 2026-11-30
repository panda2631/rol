"use client";

import {
  Box,
  Card,
  CardContent,
  Chip,
  Typography,
} from "@mui/material";

export default function HabilidadCard({ habilidad }) {
  return (
    <Card
      sx={{
        height: "100%",
        bgcolor: "#1E293B",
        border: "1px solid #334155",
        transition: "all .2s ease",

        "&:hover": {
          borderColor: "#d4af37",
          transform: "translateY(-2px)",
          boxShadow: 4,
        },
      }}
    >
      <CardContent>
        <Typography
          variant="h5"
          color="warning.main"
          gutterBottom
        >
          {habilidad.nombre}
        </Typography>

        <Box
          sx={{
            display: "flex",
            flexDirection: "row",
            flexWrap: "wrap",
            gap: 1,
            mb: 2,
          }}
        >
          <Chip
            color="primary"
            label={
              habilidad.pilar ||
              habilidad.escuela_o_pilar ||
              "Sin Pilar"
            }
          />

          <Chip
            label={`Nivel ${
              habilidad.nivel || "-"
            }`}
          />

          <Chip
            color="error"
            label={`${
              habilidad.coste_ki ||
              habilidad.costo_ki ||
              habilidad.ki ||
              "-"
            } Ki`}
          />

          {(habilidad.coste_exp ||
            habilidad.exp) && (
            <Chip
              color="success"
              label={`${
                habilidad.coste_exp ||
                habilidad.exp
              } EXP`}
            />
          )}
        </Box>

        <Typography
          variant="body2"
          color="text.secondary"
        >
          {habilidad.descripcion ||
            "Sin descripción disponible."}
        </Typography>
      </CardContent>
    </Card>
  );
}