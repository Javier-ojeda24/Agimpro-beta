import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import Paths from "@/components/home/Paths";
import Sectors from "@/components/home/Sectors";
import Steps from "@/components/home/Steps";
import Estela from "@/components/home/Estela";
import HomeMotion from "@/components/home/HomeMotion";

export const metadata: Metadata = {
  title: { absolute: "AGINPRO | Licencias de música grabada en Guatemala" },
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <HomeMotion />
      <main id="top">
        <Hero />
        <Paths />
        <Sectors />
        <Steps />
        <Estela />
      </main>
    </>
  );
}
