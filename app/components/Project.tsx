import Image from "next/image";
import { Github, ArrowUpRight } from "lucide-react";

const projects = [
  {
    title: "Mono Darius",
    description:
      "Guia de League of Legends com 172 confrontos para quem joga de Darius no topo. O simulador cruza as escolhas dos dois times e sugere quem focar, quando entrar na luta e como adaptar feitiços, runas e itens.",
    image: null,
    github: "https://github.com/Dyego27/MonoDarius",
    demo: "https://mono-darius.vercel.app/",
    tech: ["React", "TypeScript", "Tailwind CSS", "Java", "Spring Boot"],
  },
  {
    title: "Barbearia do Denius",
    description:
      "Website profissional para barbearia com design moderno, responsivo e foco em conversão.",
    image: "/barbearia.png",
    github: "https://github.com/Dyego27/DgBarbeariaAcaiteria",
    demo: "https://barbeariadodenius.vercel.app/",
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
  },
];

function MonoCover() {
  return (
    <div
      role="img"
      aria-label="Mono Darius, confronto entre Darius e Vayne"
      className="absolute inset-0 isolate overflow-hidden bg-[#140f17] [container-type:inline-size]"
    >
      <div className="absolute inset-y-0 left-0 w-[57%]">
        <Image
          src="/mono-darius/darius.jpg"
          alt=""
          sizes="(min-width: 1024px) 360px, 60vw"
          fill
          className="object-cover object-[55%_15%] -scale-x-100"
        />
      </div>
      <div
        className="absolute inset-y-0 right-0 w-[56%] bg-rose-500"
        style={{ clipPath: "polygon(21% 0, 100% 0, 100% 100%, 0 100%)" }}
      >
        <Image
          src="/mono-darius/vayne.jpg"
          alt=""
          sizes="(min-width: 1024px) 360px, 60vw"
          fill
          className="object-cover object-[86%_20%]"
          style={{ clipPath: "polygon(21.7% 0, 100% 0, 100% 100%, 0.7% 100%)" }}
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-[#070812] via-transparent to-black/10" />
      <div className="absolute inset-0 grid place-items-center text-[9cqw] font-black italic tracking-tighter drop-shadow-[0_3px_8px_#0b0610]">
        VS
      </div>
      <div className="absolute bottom-[7%] left-[6%] border-l-[0.6cqw] border-rose-500 pl-[2cqw] text-[5.6cqw] leading-none font-black tracking-tighter italic">
        MONO <span className="text-rose-500">DARIUS</span>
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <section className="w-full bg-[#070816] text-white py-16 md:py-24 px-6" id="project">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <p className="text-sm font-medium tracking-[0.2em] uppercase bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
            03 / Trabalhos em destaque
          </p>

          <h2 className="text-4xl md:text-6xl font-bold mt-4">Projetos</h2>

          <p className="text-gray-400 mt-6 max-w-xl text-lg">
            Conheça os projetos em funcionamento ou explore o código no GitHub.
          </p>
        </div>

        <div className="grid gap-10">
          {projects.map((project) => (
            <div
              key={project.github}
              className="group grid items-center lg:grid-cols-2 relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#0f172a] to-[#0b0f1f] border border-white/10 hover:border-purple-500/40 transition-all duration-500"
            >
              <div className="relative aspect-video w-full overflow-hidden">
                {project.image ? (
                  <>
                    <Image
                      src={project.image}
                      alt={`Página inicial da ${project.title}`}
                      sizes="(min-width: 1280px) 640px, (min-width: 1024px) 50vw, 100vw"
                      fill
                      className="object-cover group-hover:scale-110 transition duration-700 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0b0f1f] via-transparent to-transparent" />
                  </>
                ) : (
                  <MonoCover />
                )}
              </div>

              <div className="relative p-5 sm:p-8">
                <h3 className="text-2xl font-semibold mb-4">{project.title}</h3>

                <p className="text-gray-400 leading-relaxed mb-6">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-3 mb-8">
                  {project.tech.map((tech) => (
                    <span key={tech} className="rounded-full border border-cyan-300/20 bg-cyan-300/5 px-3 py-1 font-mono text-xs text-cyan-200">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <a
                    href={project.github}
                    aria-label={`GitHub de ${project.title}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-white/15 hover:border-white/40 transition text-sm"
                  >
                    <Github size={16} />
                    GitHub
                  </a>

                  <a
                    href={project.demo}
                    aria-label={`Visitar site de ${project.title}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-medium bg-gradient-to-r from-cyan-500 to-purple-600 hover:opacity-90 transition"
                  >
                    <ArrowUpRight size={16} />
                    Visitar site
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
