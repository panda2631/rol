"use client";

import { useMemo } from "react";
import {
  Box,
  Chip,
  Divider,
  IconButton,
  Paper,
  Typography,
} from "@mui/material";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";

export default function PanelDetalleHabilidad({
  habilidad,
  habilidades = [],
  onClose,
  onSelectById,
}) {
  const byId = useMemo(() => {
    const map = new Map();
    habilidades.forEach((hab) => {
      if (hab?._id) map.set(hab._id, hab);
    });
    return map;
  }, [habilidades]);

  if (!habilidad) {
    return (
      <Paper
        elevation={0}
        sx={{
          p: 3,
          bgcolor: "#131c2e",
          border: "1px solid #334155",
          borderRadius: 3,
        }}
      >
        <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
          Detalle de Técnica
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Haz clic en cualquier nodo del árbol para revisar su descripción,
          costes y conexiones de progresión.
        </Typography>
      </Paper>
    );
  }

  const pilarPrincipal =
    habilidad.escuela_o_pilar || habilidad.pilar || "Sin Pilar";
  const secundarios = Array.isArray(habilidad.pilares_secundarios)
    ? habilidad.pilares_secundarios
    : [];
  const previas = Array.isArray(habilidad.habilidad_previa)
    ? habilidad.habilidad_previa.map((id) => byId.get(id)).filter(Boolean)
    : [];
  const siguientes = Array.isArray(habilidad.habilidad_siguiente)
    ? habilidad.habilidad_siguiente.map((id) => byId.get(id)).filter(Boolean)
    : [];

  const costeKi =
    habilidad.coste_ki ?? habilidad.costo_ki ?? habilidad.ki ?? "-";
  const costeExp = habilidad.coste_exp ?? habilidad.exp;

  return (
    <Paper
      elevation={0}
      sx={{
        p: 3,
        bgcolor: "#131c2e",
        border: "1px solid #d4af37",
        borderRadius: 3,
      }}
    >
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          gap: 1,
          mb: 1.5,
        }}
      >
        <Box>
          <Typography
            variant="caption"
            sx={{
              color: "#d4af37",
              fontWeight: "bold",
              letterSpacing: 0.8,
              textTransform: "uppercase",
            }}
          >
            {pilarPrincipal}
          </Typography>
          <Typography variant="h6" fontWeight="bold" sx={{ lineHeight: 1.25 }}>
            {habilidad.nombre}
          </Typography>
        </Box>

        {onClose && (
          <IconButton
            size="small"
            onClick={onClose}
            aria-label="Cerrar detalle"
            sx={{ color: "text.secondary" }}
          >
            <CloseRoundedIcon fontSize="small" />
          </IconButton>
        )}
      </Box>

      <Box
        sx={{
          display: "flex",
          flexDirection: "row",
          flexWrap: "wrap",
          gap: 1,
          mb: 2,
        }}
      >
        <Chip size="small" label={`Nivel ${habilidad.nivel ?? "-"}`} />
        <Chip size="small" color="error" label={`${costeKi} Ki`} />
        {costeExp !== undefined && costeExp !== null && (
          <Chip size="small" color="success" label={`${costeExp} EXP`} />
        )}
      </Box>

      <Typography
        variant="body2"
        color="text.secondary"
        sx={{ lineHeight: 1.6, mb: 2 }}
      >
        {habilidad.descripcion || "Sin descripción disponible."}
      </Typography>

      {secundarios.length > 0 && (
        <Box sx={{ mb: 2 }}>
          <Typography
            variant="caption"
            fontWeight="bold"
            color="text.secondary"
            sx={{ display: "block", mb: 0.75, textTransform: "uppercase" }}
          >
            Pilares Secundarios
          </Typography>
          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.75 }}>
            {secundarios.map((sec) => (
              <Chip
                key={sec}
                size="small"
                variant="outlined"
                label={sec}
                sx={{ borderColor: "rgba(212, 175, 55, 0.5)", color: "#f8fafc" }}
              />
            ))}
          </Box>
        </Box>
      )}

      {(previas.length > 0 || siguientes.length > 0) && (
        <>
          <Divider sx={{ borderColor: "rgba(255,255,255,0.08)", my: 2 }} />

          {previas.length > 0 && (
            <Box sx={{ mb: 2 }}>
              <Typography
                variant="caption"
                fontWeight="bold"
                color="text.secondary"
                sx={{ display: "block", mb: 0.75, textTransform: "uppercase" }}
              >
                Habilidad Previa
              </Typography>
              <Box sx={{ display: "flex", flexDirection: "column", gap: 0.75 }}>
                {previas.map((prev) => (
                  <Box
                    key={prev._id}
                    onClick={() => onSelectById && onSelectById(prev._id)}
                    sx={{
                      p: 1,
                      borderRadius: 2,
                      bgcolor: "rgba(255,255,255,0.03)",
                      border: "1px solid #334155",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      gap: 1,
                      "&:hover": { borderColor: "#d4af37" },
                    }}
                  >
                    <ArrowBackRoundedIcon fontSize="small" sx={{ color: "#d4af37" }} />
                    <Box sx={{ minWidth: 0 }}>
                      <Typography variant="body2" fontWeight="bold" noWrap>
                        {prev.nombre}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        Nivel {prev.nivel} · {prev.coste_ki} Ki
                      </Typography>
                    </Box>
                  </Box>
                ))}
              </Box>
            </Box>
          )}

          {siguientes.length > 0 && (
            <Box>
              <Typography
                variant="caption"
                fontWeight="bold"
                color="text.secondary"
                sx={{ display: "block", mb: 0.75, textTransform: "uppercase" }}
              >
                Habilidades Siguientes
              </Typography>
              <Box sx={{ display: "flex", flexDirection: "column", gap: 0.75 }}>
                {siguientes.map((next) => (
                  <Box
                    key={next._id}
                    onClick={() => onSelectById && onSelectById(next._id)}
                    sx={{
                      p: 1,
                      borderRadius: 2,
                      bgcolor: "rgba(255,255,255,0.03)",
                      border: "1px solid #334155",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: 1,
                      "&:hover": { borderColor: "#d4af37" },
                    }}
                  >
                    <Box sx={{ minWidth: 0 }}>
                      <Typography variant="body2" fontWeight="bold" noWrap>
                        {next.nombre}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        Nivel {next.nivel} · {next.coste_ki} Ki
                      </Typography>
                    </Box>
                    <ArrowForwardRoundedIcon fontSize="small" sx={{ color: "#d4af37" }} />
                  </Box>
                ))}
              </Box>
            </Box>
          )}
        </>
      )}
    </Paper>
  );
}