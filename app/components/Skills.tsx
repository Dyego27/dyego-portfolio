import {
  SiHtml5,
  SiCss,
  SiJavascript,
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiPrisma,
  SiPostgresql,
} from "react-icons/si";

const skills = [
  { name: "HTML", icon: SiHtml5, color: "#E34F26" },
  { name: "CSS", icon: SiCss, color: "#1572B6" },
  { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
  { name: "React", icon: SiReact, color: "#61DAFB" },
  { name: "Next.js", icon: SiNextdotjs, color: "#FFFFFF" },
  { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
  { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
  { name: "Prisma", icon: SiPrisma, color: "#8B5CF6" },
  { name: "PostgreSQL", icon: SiPostgresql, color: "#336791" },
];

const softSkills = [
  "Proativo",
  "Trabalho em Equipe",
  "Solução de problemas",
  "Comunicação",
  "Adaptabilidade",
];

export default function Skills() {
  return (
    <section id="skills" className="w-full bg-[#050816] py-16 md:py-24 px-6">
      <div className="max-w-7xl mx-auto text-center">
        <p className="eyebrow mb-4">02 / FERRAMENTAS</p>
        <h2 className="text-3xl md:text-4xl font-bold text-white tracking-wide">
          Habilidades técnicas
        </h2>

        <p className="text-gray-400 mt-3 mb-16">
          Tecnologias que utilizo para criar experiências web incríveis.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-3 sm:gap-6">
          {skills.map((skill) => {
            const Icon = skill.icon;

            return (
              <div key={skill.name} className="skill-tile rounded-2xl border border-white/10 bg-white/5 p-4 sm:p-6 flex flex-col items-center">
                <Icon size={36} color={skill.color} aria-hidden="true" />

                <span className="mt-6 text-white font-medium">
                  {skill.name}
                </span>

                <div
                  className="h-[3px] w-16 mt-4 rounded-full"
                  style={{ backgroundColor: skill.color }}
                />
              </div>
            );
          })}
        </div>

        <div className="mt-20">
          <h3 className="text-xl font-semibold text-white mb-8">Habilidades interpessoais</h3>

          <div className="flex flex-wrap justify-center gap-4">
            {softSkills.map((skill) => (
              <span
                key={skill}
                className="px-6 py-2 rounded-full bg-white/5 border border-white/10 text-gray-300 text-sm hover:border-white/30 transition"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
