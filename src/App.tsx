import { useScrollRefreshOnLoad } from "@/lib/gsap";
import SmoothScroll from "@/components/SmoothScroll";
import Nav from "@/components/Nav";
import Noise from "@/components/Noise";
import Hero from "@/sections/Hero";
import Manifesto from "@/sections/Manifesto";
import Modules from "@/sections/Modules";
import Mcp from "@/sections/Mcp";
import Workflow from "@/sections/Workflow";
import Footer from "@/sections/Footer";
import { BrowserRouter, Routes, Route } from "react-router-dom";

export default function App() {
  useScrollRefreshOnLoad();

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={
          <SmoothScroll>
            <Nav />
            <main>
              <Hero />
              <Manifesto />
              <Modules />
              <Mcp />
              <Workflow />
            </main>
            <Footer />
            <Noise opacity={1} />
          </SmoothScroll>
        } />
      </Routes>
    </BrowserRouter>
  );
}
