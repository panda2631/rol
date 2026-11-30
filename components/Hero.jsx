"use client";

import Link from "next/link";
import { Box, Button, Chip, Container, Typography } from "@mui/material";
import AutoStoriesRoundedIcon from "@mui/icons-material/AutoStoriesRounded";
import BoltRoundedIcon from "@mui/icons-material/BoltRounded";

export default function Hero() {
  return (
    <Box
      component="section"
      sx={{
        py: { xs: 8, md: 11 },
        borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
        background:
          "radial-gradient(circle at top, rgba(99, 102, 241, 0.16) 0%, rgba(15, 17, 23, 0) 65%)",
      }}
    >
      <Container maxWidth="lg">
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            gap: 3,
            maxWidth: 760,
          }}
        >
          <Chip
            icon={<AutoStoriesRoundedIcon />}
            label="Enciclopedia de Fantasía y Rol"
            variant="outlined"
            color="primary"
          />

          <Typography
            variant="h2"
            component="h1"
            fontWeight="bold"
            sx={{ fontSize: { xs: "2.25rem", sm: "3rem", md: "3.5rem" } }}
          >
            Crónicas de Aeteria
          </Typography>

          <Typography variant="h6" color="text.secondary" fontWeight={400}>
            Explora reglas, escuelas de combate, magia, razas, criaturas y
            regiones de un mundo diseñado para partidas de rol.
          </Typography>

          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", sm: "row" },
              gap: 2,
              pt: 1,
            }}
          >
            <Button
              component={Link}
              href="/ki"
              variant="contained"
              size="large"
              startIcon={<BoltRoundedIcon />}
            >
              Explorar Habilidades de Ki
            </Button>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}