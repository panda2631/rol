"use client";

import Navbar from "../../components/Navbar";
import EnDesarrollo from "../../components/EnDesarrollo";
import { Container } from "@mui/material";

export default function ObjetosPage() {
  return (
    <>
      <Navbar />
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <EnDesarrollo
          titulo="Objetos e Ítems"
          descripcion="Las armas, armaduras, reliquias y artefactos de Crónicas de Aeteria están en construcción. ¡Siéntete libre de curiosear el resto del proyecto mientras avanzamos!"
        />
      </Container>
    </>
  );
}