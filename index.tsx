import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/campaign/header";
import { Hero } from "@/components/campaign/hero";
import {
  ActividadSection,
  AyudarSection,
  CadaAporteSection,
  DestinoSection,
  DonarSection,
  Footer,
  GallerySection,
  MessageSection,
  MobileDock,
  TransparenciaSection,
} from "@/components/campaign/sections";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  return (
    <>
      <Header />
      <main id="contenido">
        <Hero />
        <MessageSection />
        <GallerySection />
        <DestinoSection />
        <AyudarSection />
        <DonarSection />
        <CadaAporteSection />
        <ActividadSection />
        <TransparenciaSection />
      </main>
      <Footer />
      <MobileDock />
    </>
  );
}
