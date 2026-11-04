import { contacts } from "../contacts";

export default function Contact() {
  return (
    <section id="contact" className="border-t border-white/10 bg-[#101324] px-6 py-16 md:py-24">
      <div className="mx-auto max-w-7xl">
        <p className="text-sm uppercase tracking-widest text-cyan-300">Contato</p>
        <h2 className="mt-4 text-4xl font-bold md:text-5xl">Vamos conversar?</h2>
        <p className="mt-4 max-w-xl text-slate-300">Entre em contato para falar de um projeto, trocar ideias ou conversar sobre oportunidades de desenvolvimento front-end.</p>
        <div className="my-8 grid gap-4 md:grid-cols-3">
          {contacts.map(({ title, value, href }) => (
            <a key={href} href={href} className="rounded-xl border border-white/15 bg-white/5 p-5 hover:border-cyan-300">
              <span className="block text-sm text-slate-300">{title}</span>
              <span className="mt-2 block break-words font-semibold">{value}</span>
            </a>
          ))}
        </div>
        <a href="https://www.instagram.com/dynho999/" className="inline-block py-2 text-cyan-300 underline underline-offset-4">Enviar mensagem pelo Instagram</a>
      </div>
    </section>
  );
}
