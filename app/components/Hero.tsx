export default function Hero() {
  return (
    <section id="home" className="bg-[radial-gradient(ellipse_at_top_right,#272047,transparent_65%)] px-6">
      <div className="mx-auto grid max-w-7xl items-center gap-10 py-20 md:min-h-[75svh] md:grid-cols-[3fr_2fr] md:py-24">
        <div>
          <p className="text-xs font-semibold tracking-[0.2em] text-cyan-300 uppercase">Desenvolvedor front-end</p>
          <h1 className="mt-5 text-5xl font-bold tracking-tight sm:text-7xl">Dyego Luis<br /><span className="text-cyan-300">Mendonça</span></h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-slate-300">Estudo Ciência da Computação e desenvolvo interfaces para a web com React, Next.js e TypeScript.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#project" className="rounded-full bg-cyan-300 px-6 py-3 font-semibold text-slate-950 hover:bg-cyan-200">Ver projetos</a>
            <a href="#contact" className="rounded-full border border-white/30 px-6 py-3 hover:bg-white/10">Fale comigo</a>
          </div>
        </div>
        <div aria-hidden="true" className="hidden aspect-square w-full max-w-72 rotate-3 place-items-center justify-self-center rounded-[3rem] border border-violet-400/30 bg-gradient-to-br from-violet-500/25 to-cyan-400/10 md:grid">
          <span className="-rotate-3 font-mono text-7xl tracking-tighter text-cyan-200">&lt;DL /&gt;</span>
        </div>
      </div>
    </section>
  );
}
