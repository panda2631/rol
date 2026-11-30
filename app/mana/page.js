"use client";

import Navbar from "../../components/Navbar";
import EnDesarrollo from "../../components/EnDesarrollo";
import { Container } from "@mui/material";

export default function ManaPage() {
  return (
    <>
      <Navbar />
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <EnDesarrollo
          titulo="Habilidades de Maná"
          descripcion="La magia y el conocimiento arcano de Crónicas de Aeteria están en construcción. ¡Siéntete libre de curiosear el resto del proyecto mientras avanzamos!"
        />
      </Container>
    </>
  );
}