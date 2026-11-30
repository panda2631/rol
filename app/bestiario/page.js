"use client";

import Navbar from "../../components/Navbar";
import EnDesarrollo from "../../components/EnDesarrollo";
import { Container } from "@mui/material";

export default function BestiarioPage() {
  return (
    <>
      <Navbar />
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <EnDesarrollo
          titulo="Bestiario"
          descripcion="Las criaturas, monstruos y amenazas de Crónicas de Aeteria están en construcción. ¡Siéntete libre de curiosear el resto del proyecto mientras avanzamos!"
        />
      </Container>
    </>
  );
}