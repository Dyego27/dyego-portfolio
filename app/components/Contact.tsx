import { Send } from "lucide-react";
import { contacts } from "../contacts";

export default function Contact() {
  return (
    <section id="contact" className="border-t border-white/10 bg-[#101324] px-6 py-16 md:py-24">
      <div className="mx-auto max-w-7xl">
        <p className="text-sm uppercase tracking-widest text-cyan-300">04 / Contato</p>
        <h2 className="mt-4 text-4xl font-bold md:text-5xl">Vamos conversar?</h2>
        <p className="mt-4 max-w-xl text-slate-300">Estou sempre aberto a discutir novos projetos, ideias criativas ou oportunidades de fazer parte da sua visão.</p>
        <div className="my-8 grid gap-4 md:grid-cols-3">
          {contacts.map(({ title, value, href, Icon }) => (
            <a key={href} href={href} className="contact-tile rounded-xl border border-white/15 bg-white/5 p-5 hover:border-cyan-300">
              <Icon size={29} aria-hidden="true" className="mb-5 text-violet-300" />
              <span className="block text-sm text-slate-300">{title}</span>
              <span className="mt-2 block break-words font-semibold">{value}</span>
            </a>
          ))}
        </div>
        <p className="text-slate-300">Procura um desenvolvedor front-end dedicado para o seu próximo projeto?</p>
        <a href="https://www.instagram.com/dynho999/" className="inline-flex items-center gap-2 py-2 text-cyan-300 underline underline-offset-4"><Send size={18} /> Enviar mensagem pelo Instagram</a>
      </div>
    </section>
  );
}
