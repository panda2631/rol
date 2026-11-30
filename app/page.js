"use client";

import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import EstadisticasMundo from "../components/EstadisticasMundo";
import ModuloCard from "../components/ModuloCard";

import { habilidades } from "../data/habilidades_ki";
import { niveles } from "../data/niveles_habilidades";
import { pilares } from "../data/pilares_escuelas";

import {
  Box,
  Container,
  Grid,
  Typography,
} from "@mui/material";

const modulos = [
  {
    titulo: "Habilidades de Ki",
    descripcion:
      "Escuelas, niveles de dominio y técnicas de combate.",
    href: "/ki",
    disponible: true,
  },
  {
    titulo: "Habilidades de Mana",
    descripcion:
      "Magia, hechizos y conocimiento arcano.",
    href: "/mana",
    disponible: false,
  },
  {
    titulo: "Razas",
    descripcion:
      "Los distintos pueblos y culturas del mundo.",
    href: "/razas",
    disponible: false,
  },
  {
    titulo: "Dotes",
    descripcion:
      "Talentos especiales y capacidades únicas.",
    href: "/dotes",
    disponible: false,
  },
  {
    titulo: "Objetos",
    descripcion:
      "Armas, armaduras, reliquias y artefactos.",
    href: "/objetos",
    disponible: false,
  },
  {
    titulo: "Bestiario",
    descripcion:
      "Criaturas, monstruos y amenazas conocidas.",
    href: "/bestiario",
    disponible: false,
  },
  {
    titulo: "Locaciones",
    descripcion:
      "Regiones, ciudades y lugares de interés.",
    href: "/locaciones",
    disponible: false,
  },
];

export default function Home() {
  return (
    <>
      <Navbar />

      <Hero />

      <Container
        maxWidth="xl"
        sx={{ py: 6 }}
      >
        <EstadisticasMundo
          escuelas={pilares.length}
          niveles={niveles.length}
          habilidadesKi={habilidades.length}
        />

        <Box sx={{ mb: 4 }}>
          <Typography
            variant="h4"
            gutterBottom
            fontWeight="bold"
          >
            Explorar la Enciclopedia
          </Typography>

          <Typography
            color="text.secondary"
          >
            Esta enciclopedia reúne la información
            de un proyecto personal de juego de rol
            y mundo de fantasía. Actualmente el
            sistema de Ki es el módulo más avanzado,
            aunque nuevas secciones serán agregadas
            progresivamente.
          </Typography>
        </Box>

        <Grid
          container
          spacing={3}
        >
          {modulos.map((modulo) => (
            <Grid
              key={modulo.titulo}
              size={{
                xs: 12,
                md: 6,
                lg: 4,
              }}
            >
              <ModuloCard
                titulo={modulo.titulo}
                descripcion={modulo.descripcion}
                href={modulo.href}
                disponible={modulo.disponible}
              />
            </Grid>
          ))}
        </Grid>
      </Container>
    </>
  );
}