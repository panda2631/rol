"use client";

import { Box, Divider, Tooltip, Typography } from "@mui/material";
import LocalFireDepartmentRoundedIcon from "@mui/icons-material/LocalFireDepartmentRounded";
import ShieldRoundedIcon from "@mui/icons-material/ShieldRounded";
import SpeedRoundedIcon from "@mui/icons-material/SpeedRounded";
import SelfImprovementRoundedIcon from "@mui/icons-material/SelfImprovementRounded";
import HardwareRoundedIcon from "@mui/icons-material/HardwareRounded";
import WaterDropRoundedIcon from "@mui/icons-material/WaterDropRounded";
import BoltRoundedIcon from "@mui/icons-material/BoltRounded";

function getPilarIcon(pilar, sx = {}) {
  switch (pilar) {
    case "Potenciación":
      return <LocalFireDepartmentRoundedIcon sx={sx} />;
    case "Fortalecimiento":
      return <ShieldRoundedIcon sx={sx} />;
    case "Aceleración":
      return <SpeedRoundedIcon sx={sx} />;
    case "Quietud y Control":
      return <SelfImprovementRoundedIcon sx={sx} />;
    case "Imbuición por Contacto":
      return <HardwareRoundedIcon sx={sx} />;
    case "Drenaje":
      return <WaterDropRoundedIcon sx={sx} />;
    default:
      return <BoltRoundedIcon sx={sx} />;
  }
}

export default function NodoHabilidadArbol({
  habilidad,
  x,
  y,
  size = 54,
  branchColor = "#6366f1",
  isSelected = false,
  isRelated = false,
  isDimmed = false,
  onSelect,
}) {
  if (!habilidad) return null;

  const pilarPrincipal =
    habilidad.escuela_o_pilar || habilidad.pilar || "Sin Pilar";
  const nivel = habilidad.nivel ?? "-";
  const costeKi =
    habilidad.coste_ki ?? habilidad.costo_ki ?? habilidad.ki ?? "-";
  const costeExp = habilidad.coste_exp ?? habilidad.exp;
  const secundarios = Array.isArray(habilidad.pilares_secundarios)
    ? habilidad.pilares_secundarios
    : [];

  const tooltipContent = (
    <Box sx={{ p: 0.75, maxWidth: 300 }}>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 1,
          mb: 0.25,
        }}
      >
        <Typography
          variant="caption"
          sx={{
            color: branchColor,
            fontWeight: "bold",
            textTransform: "uppercase",
            letterSpacing: 0.5,
          }}
        >
          {pilarPrincipal}
        </Typography>
        <Typography variant="caption" sx={{ color: "#d4af37", fontWeight: "bold" }}>
          Nv. {nivel}
        </Typography>
      </Box>

      <Typography variant="subtitle2" fontWeight="bold" sx={{ color: "#f8fafc", mb: 0.5 }}>
        {habilidad.nombre}
      </Typography>

      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          gap: 1.5,
          mb: 0.75,
        }}
      >
        <Typography variant="caption" sx={{ color: "#f87171", fontWeight: "bold" }}>
          Coste: {costeKi} Ki
        </Typography>
        {costeExp !== undefined && costeExp !== null && (
          <Typography variant="caption" sx={{ color: "#4ade80", fontWeight: "bold" }}>
            EXP: {costeExp}
          </Typography>
        )}
      </Box>

      <Divider sx={{ borderColor: "rgba(255,255,255,0.12)", mb: 0.75 }} />

      <Typography
        variant="caption"
        sx={{
          color: "#e2e8f0",
          display: "block",
          lineHeight: 1.45,
        }}
      >
        {habilidad.descripcion || "Sin descripción disponible."}
      </Typography>

      {secundarios.length > 0 && (
        <Typography
          variant="caption"
          sx={{
            color: "#d4af37",
            display: "block",
            mt: 0.75,
            fontWeight: "bold",
          }}
        >
          Pilares secundarios: {secundarios.join(", ")}
        </Typography>
      )}
    </Box>
  );

  return (
    <Tooltip
      title={tooltipContent}
      arrow
      placement="top"
      enterDelay={120}
      slotProps={{
        tooltip: {
          sx: {
            bgcolor: "#0f172a",
            border: `1px solid ${isSelected ? "#d4af37" : branchColor}`,
            boxShadow: "0 10px 28px rgba(0, 0, 0, 0.65)",
            borderRadius: 2,
          },
        },
        arrow: {
          sx: {
            color: "#0f172a",
          },
        },
      }}
    >
      <Box
        role="button"
        tabIndex={0}
        onClick={() => onSelect && onSelect(habilidad)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onSelect && onSelect(habilidad);
          }
        }}
        sx={{
          position: "absolute",
          left: x - size / 2,
          top: y - size / 2,
          width: size,
          height: size,
          borderRadius: "50%",
          cursor: "pointer",
          userSelect: "none",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          bgcolor: isSelected ? "#1e293b" : "#111827",
          border: isSelected
            ? `3px solid #d4af37`
            : isRelated
              ? `2.5px solid ${branchColor}`
              : `2px solid ${branchColor}aa`,
          boxShadow: isSelected
            ? "0 0 20px rgba(212, 175, 55, 0.45)"
            : `0 4px 14px rgba(0, 0, 0, 0.45)`,
          opacity: isDimmed ? 0.22 : 1,
          transition:
            "transform 0.15s ease, border-color 0.15s ease, opacity 0.15s ease",
          "&:hover": {
            transform: "scale(1.12)",
            borderColor: "#d4af37",
            zIndex: 5,
          },
          "&:focus-visible": {
            outline: "2px solid #d4af37",
            outlineOffset: 3,
          },
        }}
      >
        {/* Badge de nivel encima del token */}
        <Box
          sx={{
            position: "absolute",
            top: -10,
            left: "50%",
            transform: "translateX(-50%)",
            px: 0.75,
            py: 0.05,
            borderRadius: 99,
            bgcolor: isSelected ? "#d4af37" : "#1e293b",
            border: `1px solid ${isSelected ? "#d4af37" : branchColor}`,
            lineHeight: 1.2,
          }}
        >
          <Typography
            variant="caption"
            sx={{
              fontSize: "0.68rem",
              fontWeight: "bold",
              color: isSelected ? "#0f1117" : "#f8fafc",
              display: "block",
            }}
          >
            {nivel}
          </Typography>
        </Box>

        {/* Ícono provisorio de MUI al centro del token */}
        {getPilarIcon(pilarPrincipal, {
          fontSize: 26,
          color: isSelected ? "#d4af37" : branchColor,
        })}
      </Box>
    </Tooltip>
  );
}