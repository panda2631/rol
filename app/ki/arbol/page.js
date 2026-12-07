"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Navbar from "../../../components/Navbar";
import ArbolKiCanvas from "../../../components/ki/ArbolKiCanvas";
import PanelDetalleHabilidad from "../../../components/ki/PanelDetalleHabilidad";

import habilidadesArbol from "../../../data/habilidades_ki_arbol.json";

import {
  Box,
  Button,
  Chip,
  Container,
  Grid,
  Typography,
} from "@mui/material";
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import CenterFocusStrongRoundedIcon from "@mui/icons-material/CenterFocusStrongRounded";

const PILARES_ARBOL = [
  "Potenciación",
  "Fortalecimiento",
  "Aceleración",
  "Quietud y Control",
  "Imbuición por Contacto",
  "Drenaje",
];

export default function ArbolKiPage() {
  const [pilarActivo, setPilarActivo] = useState("");
  const [selectedId, setSelectedId] = useState("");
  const scrollContainerRef = useRef(null);

  const habilidades = useMemo(
    () => (Array.isArray(habilidadesArbol) ? habilidadesArbol : []),
    []
  );

  const habilidadSeleccionada = useMemo(
    () => habilidades.find((h) => h._id === selectedId) || null,
    [habilidades, selectedId]
  );

  const centrarEnHexagono = useCallback(() => {
    const el = scrollContainerRef.current;
    if (!el) return;

    const targetLeft = Math.max(0, (el.scrollWidth - el.clientWidth) / 2);
    const targetTop = Math.max(0, (el.scrollHeight - el.clientHeight) / 2);

    el.scrollTo({
      left: targetLeft,
      top: targetTop,
      behavior: "smooth",
    });
  }, []);

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (!el) return;

    const targetLeft = Math.max(0, (el.scrollWidth - el.clientWidth) / 2);
    const targetTop = Math.max(0, (el.scrollHeight - el.clientHeight) / 2);

    el.scrollLeft = targetLeft;
    el.scrollTop = targetTop;
  }, []);

  const handleSelectHabilidad = useCallback((hab) => {
    if (!hab?._id) return;
    setSelectedId((prev) => (prev === hab._id ? "" : hab._id));
  }, []);

  const handleSelectById = useCallback((id) => {
    if (!id) return;
    setSelectedId(id);
  }, []);

  return (
    <Box sx={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <Navbar />

      <Container maxWidth="xl" sx={{ py: 4, flexGrow: 1 }}>
        <Box
          sx={{
            mb: 3,
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            justifyContent: "space-between",
            alignItems: { xs: "flex-start", md: "center" },
            gap: 2,
          }}
        >
          <Box>
            <Typography variant="h4" component="h1" fontWeight="bold" gutterBottom>
              Árbol de Habilidades de Ki
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Usa las barras de desplazamiento para recorrer las 6 ramas desde el
              hexágono central y haz clic en cualquier técnica para ver su detalle.
            </Typography>
          </Box>

          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              flexWrap: "wrap",
              gap: 1.5,
            }}
          >
            <Button
              variant="outlined"
              color="secondary"
              startIcon={<CenterFocusStrongRoundedIcon />}
              onClick={centrarEnHexagono}
            >
              Centrar Núcleo
            </Button>

            <Button
              component={Link}
              href="/ki"
              variant="contained"
              startIcon={<ArrowBackRoundedIcon />}
            >
              Volver a Lista
            </Button>
          </Box>
        </Box>

        <Box
          sx={{
            display: "flex",
            flexDirection: "row",
            flexWrap: "wrap",
            gap: 1,
            mb: 3,
          }}
        >
          <Chip
            label="Todos los Pilares"
            clickable
            color={!pilarActivo ? "primary" : "default"}
            variant={!pilarActivo ? "filled" : "outlined"}
            onClick={() => setPilarActivo("")}
          />

          {PILARES_ARBOL.map((pilar) => {
            const activo = pilarActivo === pilar;
            return (
              <Chip
                key={pilar}
                label={pilar}
                clickable
                color={activo ? "secondary" : "default"}
                variant={activo ? "filled" : "outlined"}
                onClick={() => setPilarActivo(activo ? "" : pilar)}
              />
            );
          })}
        </Box>

        <Grid container spacing={3} sx={{ alignItems: "flex-start" }}>
          <Grid size={{ xs: 12, lg: 9 }}>
            <ArbolKiCanvas
              ref={scrollContainerRef}
              habilidades={habilidades}
              pilarActivo={pilarActivo}
              selectedId={selectedId}
              onSelectHabilidad={handleSelectHabilidad}
            />
          </Grid>

          <Grid size={{ xs: 12, lg: 3 }}>
            <PanelDetalleHabilidad
              habilidad={habilidadSeleccionada}
              habilidades={habilidades}
              onClose={() => setSelectedId("")}
              onSelectById={handleSelectById}
            />
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}