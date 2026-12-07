"use client";

import { forwardRef, useMemo } from "react";
import { Box, Typography } from "@mui/material";
import NodoHabilidadArbol from "./NodoHabilidadArbol";

const CANVAS_SIZE = 3200;
const CENTER = CANVAS_SIZE / 2;
const HEX_RADIUS = 135;
const NODE_SIZE = 54;

// Separación entre anillos/profundidades hacia afuera
const PASO_RADIO = 115;
// Separación lateral entre nodos del mismo grupo (ajustable)
const SEPARACION_LATERAL = 82;
// Límite angular a cada lado del eje de la rama para no invadir ramas vecinas
const MAX_OFFSET_LATERAL = 185;

const ORDEN_PILARES = [
  { key: "Potenciación", label: "Potenciación", color: "#f97316", angleDeg: -90 },
  { key: "Fortalecimiento", label: "Fortalecimiento", color: "#ef4444", angleDeg: -30 },
  { key: "Aceleración", label: "Aceleración", color: "#38bdf8", angleDeg: 30 },
  { key: "Quietud y Control", label: "Quietud y Control", color: "#a78bfa", angleDeg: 90 },
  { key: "Imbuición por Contacto", label: "Imbuición por Contacto", color: "#facc15", angleDeg: 150 },
  { key: "Drenaje", label: "Drenaje", color: "#34d399", angleDeg: 210 },
];

function getHexPoints(cx, cy, r) {
  return Array.from({ length: 6 }, (_, i) => {
    const angle = ((60 * i - 60) * Math.PI) / 180;
    return `${cx + r * Math.cos(angle)},${cy + r * Math.sin(angle)}`;
  }).join(" ");
}

function ordenarRamaSinColisiones(branchHabs) {
  const byId = new Map();
  branchHabs.forEach((h) => {
    if (h?._id) byId.set(h._id, h);
  });

  // Profundidad basada en el nivel y en la cadena de habilidades previas dentro del pilar
  const depthMap = new Map();

  function getDepth(hab, visited = new Set()) {
    if (!hab?._id) return 0;
    if (depthMap.has(hab._id)) return depthMap.get(hab._id);
    if (visited.has(hab._id)) return 0;

    visited.add(hab._id);
    const prevsEnRama = (hab.habilidad_previa || []).filter((id) =>
      byId.has(id)
    );

    let depth = Math.max(0, (Number(hab.nivel) || 1) - 1);
    if (prevsEnRama.length > 0) {
      const maxPrevDepth = Math.max(
        ...prevsEnRama.map((pid) => getDepth(byId.get(pid), new Set(visited)))
      );
      depth = Math.max(depth, maxPrevDepth + 1);
    }

    depthMap.set(hab._id, depth);
    return depth;
  }

  branchHabs.forEach((h) => getDepth(h));

  const porProfundidad = new Map();
  branchHabs.forEach((hab) => {
    const d = depthMap.get(hab._id) ?? 0;
    if (!porProfundidad.has(d)) porProfundidad.set(d, []);
    porProfundidad.get(d).push(hab);
  });

  const colocados = [];
  const profundidadesOrdenadas = Array.from(porProfundidad.keys()).sort(
    (a, b) => a - b
  );

  // Guardamos la posición lateral de cada nodo para alinear hijos cerca de su previa
  const lateralPorId = new Map();

  profundidadesOrdenadas.forEach((prof) => {
    const grupo = porProfundidad.get(prof).sort((a, b) => {
      const prevA = (a.habilidad_previa || []).find((id) => lateralPorId.has(id));
      const prevB = (b.habilidad_previa || []).find((id) => lateralPorId.has(id));
      const latA = prevA ? lateralPorId.get(prevA) : 0;
      const latB = prevB ? lateralPorId.get(prevB) : 0;

      if (latA !== latB) return latA - latB;
      const nDiff = (Number(a.nivel) || 1) - (Number(b.nivel) || 1);
      if (nDiff !== 0) return nDiff;
      return String(a.nombre || "").localeCompare(String(b.nombre || ""));
    });

    const count = grupo.length;
    const anchoTotal = Math.min(
      MAX_OFFSET_LATERAL * 2,
      Math.max(0, (count - 1) * SEPARACION_LATERAL)
    );
    const pasoEfectivo = count > 1 ? anchoTotal / (count - 1) : 0;
    const inicio = -anchoTotal / 2;

    grupo.forEach((hab, i) => {
      const lateralOffset = count > 1 ? inicio + i * pasoEfectivo : 0;
      // Leve escalón radial alternado solo cuando hay 4 o más nodos en el mismo anillo
      const escalonRadial = count >= 4 && i % 2 === 1 ? 38 : 0;

      lateralPorId.set(hab._id, lateralOffset);

      colocados.push({
        hab,
        profundidad: prof,
        lateralOffset,
        escalonRadial,
      });
    });
  });

  return colocados;
}

const ArbolKiCanvas = forwardRef(function ArbolKiCanvas(
  {
    habilidades = [],
    pilarActivo = "",
    selectedId = "",
    onSelectHabilidad,
  },
  ref
) {
  const layout = useMemo(() => {
    const positions = new Map();
    const byId = new Map();

    habilidades.forEach((hab) => {
      if (hab?._id) byId.set(hab._id, hab);
    });

    ORDEN_PILARES.forEach((branch) => {
      const branchHabs = habilidades.filter(
        (h) => (h.escuela_o_pilar || h.pilar) === branch.key
      );

      const colocados = ordenarRamaSinColisiones(branchHabs);
      const rad = (branch.angleDeg * Math.PI) / 180;
      const perpRad = rad + Math.PI / 2;

      colocados.forEach(({ hab, profundidad, lateralOffset, escalonRadial }) => {
        const radioDistancia =
          HEX_RADIUS + 110 + profundidad * PASO_RADIO + escalonRadial;
        const baseX = CENTER + Math.cos(rad) * radioDistancia;
        const baseY = CENTER + Math.sin(rad) * radioDistancia;

        const x = baseX + Math.cos(perpRad) * lateralOffset;
        const y = baseY + Math.sin(perpRad) * lateralOffset;

        positions.set(hab._id, {
          x,
          y,
          hab,
          branch,
        });
      });
    });

    const edges = [];
    habilidades.forEach((hab) => {
      const origen = positions.get(hab._id);
      if (!origen || !Array.isArray(hab.habilidad_siguiente)) return;

      hab.habilidad_siguiente.forEach((nextId) => {
        const destino = positions.get(nextId);
        if (destino) {
          edges.push({
            id: `${hab._id}->${nextId}`,
            fromId: hab._id,
            toId: nextId,
            x1: origen.x,
            y1: origen.y,
            x2: destino.x,
            y2: destino.y,
            color: origen.branch.color,
          });
        }
      });
    });

    return { positions, edges, byId };
  }, [habilidades]);

  const selectedHab = selectedId ? layout.byId.get(selectedId) : null;

  const relatedIds = useMemo(() => {
    if (!selectedHab) return new Set();
    const set = new Set([selectedHab._id]);
    (selectedHab.habilidad_previa || []).forEach((id) => set.add(id));
    (selectedHab.habilidad_siguiente || []).forEach((id) => set.add(id));
    return set;
  }, [selectedHab]);

  const hexPoints = useMemo(
    () => getHexPoints(CENTER, CENTER, HEX_RADIUS),
    []
  );

  return (
    <Box
      ref={ref}
      sx={{
        width: "100%",
        height: { xs: "68vh", md: "76vh" },
        overflow: "auto",
        borderRadius: 3,
        bgcolor: "#0b0e14",
        border: "1px solid #334155",
        position: "relative",
        backgroundImage:
          "radial-gradient(rgba(148, 163, 184, 0.12) 1px, transparent 1px)",
        backgroundSize: "28px 28px",
      }}
    >
      <Box
        sx={{
          width: CANVAS_SIZE,
          height: CANVAS_SIZE,
          position: "relative",
        }}
      >
        <svg
          width={CANVAS_SIZE}
          height={CANVAS_SIZE}
          viewBox={`0 0 ${CANVAS_SIZE} ${CANVAS_SIZE}`}
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
          }}
        >
          {ORDEN_PILARES.map((branch) => {
            const rad = (branch.angleDeg * Math.PI) / 180;
            const x1 = CENTER + Math.cos(rad) * HEX_RADIUS;
            const y1 = CENTER + Math.sin(rad) * HEX_RADIUS;
            const x2 = CENTER + Math.cos(rad) * 1350;
            const y2 = CENTER + Math.sin(rad) * 1350;

            const isDimmed = pilarActivo && pilarActivo !== branch.key;

            return (
              <line
                key={branch.key}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke={branch.color}
                strokeWidth={2}
                strokeDasharray="8 8"
                opacity={isDimmed ? 0.12 : 0.35}
              />
            );
          })}

          {layout.edges.map((edge) => {
            const isHighlighted =
              selectedId &&
              (edge.fromId === selectedId || edge.toId === selectedId);
            const fromNode = layout.positions.get(edge.fromId);
            const isDimmedByPilar =
              pilarActivo &&
              fromNode &&
              fromNode.branch.key !== pilarActivo;

            return (
              <line
                key={edge.id}
                x1={edge.x1}
                y1={edge.y1}
                x2={edge.x2}
                y2={edge.y2}
                stroke={isHighlighted ? "#d4af37" : edge.color}
                strokeWidth={isHighlighted ? 3.5 : 2}
                opacity={isDimmedByPilar ? 0.12 : isHighlighted ? 1 : 0.55}
              />
            );
          })}

          <polygon
            points={hexPoints}
            fill="#141b29"
            stroke="#d4af37"
            strokeWidth={3.5}
          />
          <polygon
            points={getHexPoints(CENTER, CENTER, HEX_RADIUS - 14)}
            fill="none"
            stroke="rgba(212, 175, 55, 0.35)"
            strokeWidth={1.5}
          />
        </svg>

        <Box
          sx={{
            position: "absolute",
            left: CENTER - 95,
            top: CENTER - 48,
            width: 190,
            height: 96,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            pointerEvents: "none",
          }}
        >
          <Typography
            variant="subtitle2"
            sx={{
              color: "#d4af37",
              fontWeight: "bold",
              letterSpacing: 1.5,
              textTransform: "uppercase",
            }}
          >
            Núcleo de Ki
          </Typography>
          <Typography variant="caption" color="text.secondary">
            6 Aristas · Niveles 1 a 10
          </Typography>
        </Box>

        {ORDEN_PILARES.map((branch) => {
          const rad = (branch.angleDeg * Math.PI) / 180;
          const labelDist = HEX_RADIUS + 52;
          const lx = CENTER + Math.cos(rad) * labelDist;
          const ly = CENTER + Math.sin(rad) * labelDist;
          const count = habilidades.filter(
            (h) => (h.escuela_o_pilar || h.pilar) === branch.key
          ).length;

          return (
            <Box
              key={`label-${branch.key}`}
              sx={{
                position: "absolute",
                left: lx - 85,
                top: ly - 18,
                width: 170,
                textAlign: "center",
                px: 1,
                py: 0.4,
                borderRadius: 2,
                bgcolor: "rgba(15, 23, 42, 0.92)",
                border: `1px solid ${branch.color}`,
                pointerEvents: "none",
              }}
            >
              <Typography
                variant="caption"
                fontWeight="bold"
                sx={{ color: branch.color, display: "block", lineHeight: 1.2 }}
              >
                {branch.label}
              </Typography>
              <Typography
                variant="caption"
                color="text.secondary"
                sx={{ fontSize: "0.68rem" }}
              >
                {count > 0 ? `${count} técnicas` : "Sin técnicas aún"}
              </Typography>
            </Box>
          );
        })}

        {Array.from(layout.positions.values()).map(({ x, y, hab, branch }) => {
          const isSelected = hab._id === selectedId;
          const isRelated = relatedIds.has(hab._id);
          const isDimmedByPilar = pilarActivo && branch.key !== pilarActivo;
          const isDimmedBySelection = selectedId && !isRelated;

          return (
            <NodoHabilidadArbol
              key={hab._id}
              habilidad={hab}
              x={x}
              y={y}
              size={NODE_SIZE}
              branchColor={branch.color}
              isSelected={isSelected}
              isRelated={isRelated}
              isDimmed={isDimmedByPilar || isDimmedBySelection}
              onSelect={onSelectHabilidad}
            />
          );
        })}
      </Box>
    </Box>
  );
});

export default ArbolKiCanvas;