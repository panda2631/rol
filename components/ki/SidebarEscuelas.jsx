"use client";

import {
  Box,
  Drawer,
  Paper,
  Stack,
  Typography,
} from "@mui/material";

const drawerWidth = 320;

export default function SidebarEscuelas({ pilares }) {
  return (
    <Drawer
      variant="permanent"
      anchor="left"
      sx={{
        width: drawerWidth,
        flexShrink: 0,

        "& .MuiDrawer-paper": {
          width: drawerWidth,
          boxSizing: "border-box",
          bgcolor: "#111827",
          borderRight: "1px solid #334155",
        },
      }}
    >
      <Box sx={{ mt: 10, p: 2 }}>
        <Typography
          variant="h5"
          gutterBottom
          sx={{
            color: "#d4af37",
            fontWeight: 700,
          }}
        >
          Escuelas
        </Typography>

        <Stack spacing={2}>
          {pilares.map((escuela) => (
            <Paper
              key={escuela.id}
              elevation={3}
              sx={{
                p: 2,
                bgcolor: "#1E293B",
              }}
            >
              <Typography
                variant="h6"
                color="warning.main"
              >
                {escuela.nombre}
              </Typography>

              <Typography
                variant="body2"
                color="text.secondary"
              >
                {escuela.referente}
              </Typography>

              <Typography
                sx={{ mt: 1 }}
                variant="caption"
              >
                {escuela.ubicacion_origen}
              </Typography>
            </Paper>
          ))}
        </Stack>
      </Box>
    </Drawer>
  );
}