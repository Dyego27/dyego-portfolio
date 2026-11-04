import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import Orbit from "./Orbit";
import RoleLine from "./RoleLine";

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-grid mx-auto grid max-w-7xl items-center gap-8 px-6 md:grid-cols-[1.1fr_1fr]">
        <div className="hero-copy">
          <p className="eyebrow"><span className="signal"/> PORTFÓLIO PESSOAL <span className="mx-2 text-violet-400">/</span> FRONT-END</p>
          <h1>Dyego Luis<br/><em>Mendonça<span>.</span></em></h1>
          <RoleLine />
          <p className="max-w-lg text-base leading-relaxed text-slate-300 sm:text-lg">Sou apaixonado por criar experiências web bonitas, funcionais e fáceis de usar com React, Next.js e TypeScript.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#project" className="hero-button primary">Ver projetos <ArrowDownRight size={17}/></a>
            <a href="#contact" className="hero-button">Fale comigo <ArrowUpRight size={17}/></a>
          </div>
        </div>
        <Orbit />
      </div>
    </section>
  );
}
