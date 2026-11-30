"use client";

import Link from "next/link";
import {
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  Chip,
  Stack,
  Typography,
} from "@mui/material";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import LockClockRoundedIcon from "@mui/icons-material/LockClockRounded";

export default function ModuloCard({
  titulo,
  descripcion,
  href = "/",
  disponible = false,
}) {
  return (
    <Card
      elevation={0}
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        bgcolor: "rgba(255, 255, 255, 0.03)",
        border: "1px solid",
        borderColor: disponible
          ? "rgba(99, 102, 241, 0.35)"
          : "rgba(255, 255, 255, 0.1)",
        borderRadius: 3,
      }}
    >
      <CardContent sx={{ p: 3 }}>
        <Stack spacing={2}>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 1,
            }}
          >
            <Typography variant="h6" component="h2" fontWeight="bold">
              {titulo}
            </Typography>

            <Chip
              size="small"
              label={disponible ? "Disponible" : "Próximamente"}
              color={disponible ? "primary" : "default"}
              variant={disponible ? "filled" : "outlined"}
            />
          </Box>

          <Typography variant="body2" color="text.secondary">
            {descripcion}
          </Typography>
        </Stack>
      </CardContent>

      <CardActions sx={{ px: 3, pb: 3, pt: 0 }}>
        {disponible ? (
          <Button
            component={Link}
            href={href}
            variant="contained"
            size="small"
            endIcon={<ArrowForwardRoundedIcon />}
          >
            Abrir módulo
          </Button>
        ) : (
          <Button
            component={Link}
            href={href}
            variant="outlined"
            size="small"
            color="inherit"
            startIcon={<LockClockRoundedIcon />}
          >
            Ver avance
          </Button>
        )}
      </CardActions>
    </Card>
  );
}