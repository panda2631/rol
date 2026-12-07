"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Navbar from "../../components/Navbar";
import SidebarEscuelas from "../../components/ki/SidebarEscuelas";
import FiltrosHabilidades from "../../components/ki/FiltrosHabilidades";
import HabilidadCard from "../../components/ki/HabilidadCard";

import { habilidades } from "../../data/habilidades_ki";
import { niveles } from "../../data/niveles_habilidades";
import { pilares } from "../../data/pilares_escuelas";

import { Box, Button, Container, Grid, Typography } from "@mui/material";
import AccountTreeRoundedIcon from "@mui/icons-material/AccountTreeRounded";

export default function KiPage() {
  const [busqueda, setBusqueda] = useState("");
  const [pilar, setPilar] = useState("");
  const [nivel, setNivel] = useState("");
  const [ki, setKi] = useState("");

  const habilidadesFiltradas = useMemo(() => {
    return habilidades.filter((hab) => {
      const pilarHab = hab.pilar || hab.escuela_o_pilar || "";
      const costeKi = hab.coste_ki ?? hab.costo_ki ?? hab.ki;

      const coincidePilar = !pilar || pilarHab === pilar;
      const coincideNivel = !nivel || Number(hab.nivel) === Number(nivel);
      const coincideKi = !ki || Number(costeKi) === Number(ki);

      const texto = busqueda.trim().toLowerCase();
      const coincideTexto =
        !texto ||
        hab.nombre?.toLowerCase().includes(texto) ||
        hab.descripcion?.toLowerCase().includes(texto);

      return coincidePilar && coincideNivel && coincideKi && coincideTexto;
    });
  }, [busqueda, pilar, nivel, ki]);

  return (
    <Box sx={{ display: "flex", minHeight: "100vh" }}>
      <SidebarEscuelas pilares={pilares} />

      <Box sx={{ flexGrow: 1, minWidth: 0 }}>
        <Navbar />

        <Container maxWidth="xl" sx={{ py: 5 }}>
          <Box
            sx={{
              mb: 4,
              display: "flex",
              flexDirection: { xs: "column", md: "row" },
              justifyContent: "space-between",
              alignItems: { xs: "flex-start", md: "center" },
              gap: 2,
            }}
          >
            <Box>
              <Typography variant="h3" component="h1" fontWeight="bold" gutterBottom>
                Habilidades de Ki
              </Typography>
              <Typography color="text.secondary">
                Explora los pilares, niveles de dominio y técnicas de combate de Crónicas de Aeteria.
              </Typography>
            </Box>

            <Button
              component={Link}
              href="/ki/arbol"
              variant="contained"
              color="secondary"
              size="large"
              startIcon={<AccountTreeRoundedIcon />}
              sx={{
                fontWeight: "bold",
                color: "#0f1117",
                flexShrink: 0,
              }}
            >
              Ver Árbol de Habilidades
            </Button>
          </Box>

          <FiltrosHabilidades
            busqueda={busqueda}
            setBusqueda={setBusqueda}
            pilar={pilar}
            setPilar={setPilar}
            nivel={nivel}
            setNivel={setNivel}
            ki={ki}
            setKi={setKi}
            pilares={pilares}
            niveles={niveles}
          />

          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            Mostrando {habilidadesFiltradas.length} de {habilidades.length} habilidades
          </Typography>

          {habilidadesFiltradas.length === 0 ? (
            <Box
              sx={{
                p: 4,
                textAlign: "center",
                borderRadius: 3,
                bgcolor: "#1E293B",
                border: "1px solid #334155",
              }}
            >
              <Typography color="text.secondary">
                No se encontraron habilidades de Ki con los filtros aplicados.
              </Typography>
            </Box>
          ) : (
            <Grid container spacing={3}>
              {habilidadesFiltradas.map((habilidad, index) => (
                <Grid
                  key={`${habilidad.nombre}-${index}`}
                  size={{ xs: 12, md: 6, lg: 4 }}
                >
                  <HabilidadCard habilidad={habilidad} />
                </Grid>
              ))}
            </Grid>
          )}
        </Container>
      </Box>
    </Box>
  );
}