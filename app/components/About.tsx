import { GraduationCap, Globe } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="w-full bg-[#050816] py-16 md:py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-14 items-start">
          <div>
            <div className="flex items-center gap-4 mb-6">
              <span className="text-sm tracking-widest text-cyan-400 uppercase">
                01 / Sobre mim
              </span>

              <div className="h-[2px] w-16 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full" />
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-white">
              Criando experiências digitais com tecnologias modernas.
            </h2>
          </div>

          <div
            className="space-y-6 text-gray-300 text-base sm:text-lg"
          >
            <p>
              Sou Dyego Luis Mendonça de Lima, estudante de Ciência da
              Computação e apaixonado por desenvolvimento front-end. Sou
              especializado na criação de aplicações web bonitas, responsivas e
              fáceis de usar, utilizando as tecnologias mais recentes.
            </p>

            <p>
              Minha jornada no desenvolvimento web tem sido impulsionada pela
              curiosidade e pelo desejo de construir soluções que façam a
              diferença. Estou constantemente aprendendo e explorando novas
              tecnologias para me manter na vanguarda do desenvolvimento web
              moderno.
            </p>

            <p>
              Com sólida experiência em React, Next.js, TypeScript e frameworks
              CSS modernos, dou vida a ideias por meio de código limpo e design
              criterioso. Sou proativo, gosto de trabalhar em equipe e sempre
              busco a excelência.
            </p>

            <div className="grid sm:grid-cols-2 gap-6 pt-6">
              <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-md hover:border-cyan-400/40 transition-all duration-300">
                <GraduationCap size={26} className="text-cyan-400 mb-4" />
                <h3 className="text-white font-semibold mb-2">Formação</h3>
                <p className="text-gray-400 text-sm">
                  Licenciatura em Ciência da Computação
                </p>
              </div>

              <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-md hover:border-purple-400/40 transition-all duration-300">
                <Globe size={26} className="text-purple-400 mb-4" />
                <h3 className="text-white font-semibold mb-2">Idiomas</h3>
                <p className="text-gray-400 text-sm">Curso de inglês no CCAA</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
