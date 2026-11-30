"use client";

import {
  Box,
  Grid,
  MenuItem,
  Paper,
  Select,
  TextField,
  Typography,
} from "@mui/material";

export default function FiltroHabilidades({
  busqueda,
  setBusqueda,

  pilar,
  setPilar,

  nivel,
  setNivel,

  ki,
  setKi,

  pilares,
  niveles,
}) {
  return (

    <Paper
      sx={{
        mb: 4,
        p: 3,
        bgcolor: "#1E293B",
      }}
    >

      <Typography
        variant="h5"
        gutterBottom
      >
        Filtros
      </Typography>

      <Grid
        container
        spacing={2}
      >

        <Grid size={{ xs: 12, md: 3 }}>

          <TextField
            fullWidth
            label="Buscar habilidad"
            value={busqueda}
            onChange={(e) =>
              setBusqueda(e.target.value)
            }
          />

        </Grid>

        <Grid size={{ xs: 12, md: 3 }}>

          <Select
            fullWidth
            displayEmpty
            value={pilar}
            onChange={(e) =>
              setPilar(e.target.value)
            }
          >

            <MenuItem value="">
              Todos los pilares
            </MenuItem>

            {pilares.map((item) => (

              <MenuItem
                key={item.id}
                value={item.nombre}
              >
                {item.nombre}
              </MenuItem>

            ))}

          </Select>

        </Grid>

        <Grid size={{ xs: 12, md: 3 }}>

          <Select
            fullWidth
            displayEmpty
            value={nivel}
            onChange={(e) =>
              setNivel(e.target.value)
            }
          >

            <MenuItem value="">
              Todos los niveles
            </MenuItem>

            {niveles.map((item) => (

              <MenuItem
                key={item.nivel}
                value={item.nivel}
              >
                Nivel {item.nivel}
              </MenuItem>

            ))}

          </Select>

        </Grid>

        <Grid size={{ xs: 12, md: 3 }}>

          <Select
            fullWidth
            displayEmpty
            value={ki}
            onChange={(e) =>
              setKi(e.target.value)
            }
          >

            <MenuItem value="">
              Todo Ki
            </MenuItem>

            {Array.from(
              { length: 20 },
              (_, i) => i + 1
            ).map((valor) => (

              <MenuItem
                key={valor}
                value={valor}
              >
                {valor} Ki
              </MenuItem>

            ))}

          </Select>

        </Grid>

      </Grid>

    </Paper>

  );
}