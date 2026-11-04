import { contacts } from "../contacts";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 px-6 py-6">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 text-sm text-slate-300">
        <p>© {new Date().getFullYear()} Dyego Luis Mendonça</p>
        <div className="flex flex-wrap gap-5">
          {contacts.map(({ title, href }) => (
            <a key={href} href={href} className="py-2 hover:text-cyan-300">{title}</a>
          ))}
        </div>
      </div>
    </footer>
  );
}
