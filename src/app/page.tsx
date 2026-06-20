import CarSequence from "@/components/canvas/CarSequence";
import Hero from "@/components/sections/Hero";
import DesignReveal from "@/components/sections/DesignReveal";
import Aerodynamics from "@/components/sections/Aerodynamics";
import Powertrain from "@/components/sections/Powertrain";
import Interior from "@/components/sections/Interior";
import Reassembly from "@/components/sections/Reassembly";
import Gallery from "@/components/sections/Gallery";
import Performance from "@/components/sections/Performance";

export default function Home() {
  return (
    <main className="relative w-full">
      <CarSequence />
      
      {/* Scrollable Storytelling Sections */}
      <div className="relative z-10 w-full">
        <Hero />
        <DesignReveal />
        <Aerodynamics />
        <Powertrain />
        <Interior />
        <Reassembly />
        <Performance />
        <Gallery />
      </div>
    </main>
  );
}
