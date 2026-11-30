"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AppBar,
  Box,
  Button,
  Container,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemText,
  Stack,
  Toolbar,
  Typography,
} from "@mui/material";
import MenuRoundedIcon from "@mui/icons-material/MenuRounded";
import AutoStoriesRoundedIcon from "@mui/icons-material/AutoStoriesRounded";

const navItems = [
  { label: "Inicio", href: "/" },
  { label: "Ki", href: "/ki" },
  { label: "Mana", href: "/mana" },
  { label: "Items", href: "/objetos" },
  { label: "Dotes", href: "/dotes" },
  { label: "Razas", href: "/razas" },
  { label: "Locaciones", href: "/locaciones" },
  { label: "Bestiario", href: "/bestiario" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleToggleDrawer = () => {
    setMobileOpen((prev) => !prev);
  };

  return (
    <>
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          bgcolor: "rgba(15, 17, 23, 0.85)",
          backdropFilter: "blur(12px)",
          borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
        }}
      >
        <Container maxWidth="xl">
          <Toolbar disableGutters sx={{ justifyContent: "space-between", gap: 2 }}>
            <Box
              component={Link}
              href="/"
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1.2,
                textDecoration: "none",
                color: "inherit",
              }}
            >
              <AutoStoriesRoundedIcon color="primary" />
              <Typography variant="h6" fontWeight="bold" noWrap>
                Crónicas de Aeteria
              </Typography>
            </Box>

            <Stack
              direction="row"
              spacing={0.5}
              sx={{ display: { xs: "none", md: "flex" }, alignItems: "center" }}
            >
              {navItems.map((item) => {
                const active =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname?.startsWith(item.href);

                return (
                  <Button
                    key={item.href}
                    component={Link}
                    href={item.href}
                    size="small"
                    variant={active ? "contained" : "text"}
                    color={active ? "primary" : "inherit"}
                    sx={{
                      px: 1.5,
                      color: active ? undefined : "text.secondary",
                    }}
                  >
                    {item.label}
                  </Button>
                );
              })}
            </Stack>

            <IconButton
              color="inherit"
              edge="end"
              onClick={handleToggleDrawer}
              sx={{ display: { md: "none" } }}
              aria-label="Abrir menú de navegación"
            >
              <MenuRoundedIcon />
            </IconButton>
          </Toolbar>
        </Container>
      </AppBar>

      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={handleToggleDrawer}
        PaperProps={{
          sx: {
            width: 260,
            bgcolor: "#0f1117",
            color: "text.primary",
            borderLeft: "1px solid rgba(255, 255, 255, 0.08)",
          },
        }}
      >
        <Box sx={{ p: 2 }}>
          <Typography variant="subtitle1" fontWeight="bold" sx={{ px: 2, py: 1 }}>
            Secciones
          </Typography>
          <List>
            {navItems.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname?.startsWith(item.href);

              return (
                <ListItemButton
                  key={item.href}
                  component={Link}
                  href={item.href}
                  selected={active}
                  onClick={handleToggleDrawer}
                  sx={{ borderRadius: 2, mb: 0.5 }}
                >
                  <ListItemText primary={item.label} />
                </ListItemButton>
              );
            })}
          </List>
        </Box>
      </Drawer>
    </>
  );
}