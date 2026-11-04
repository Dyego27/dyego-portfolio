"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  ["home", "Início"], ["about", "Sobre"], ["skills", "Habilidades"],
  ["project", "Projetos"], ["contact", "Contato"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#070816]">
      <nav aria-label="Principal" onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          event.currentTarget.querySelector("button")?.focus();
        }
      }} className="relative mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <a href="#home" onClick={() => setOpen(false)} className="text-xl font-semibold">Dyego<span className="text-cyan-300">.dev</span></a>
        <button type="button" aria-label={open ? "Fechar menu" : "Abrir menu"} aria-expanded={open} aria-controls="nav-links" onClick={() => setOpen(!open)} className="grid size-11 place-items-center md:hidden">
          {open ? <X /> : <Menu />}
        </button>
        <ul id="nav-links" className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-full flex-col border-b border-white/10 bg-[#070816] px-6 py-3 md:static md:flex md:flex-row md:gap-6 md:border-0 md:p-0`}>
          {links.map(([id, label]) => (
            <li key={id}><a onClick={() => setOpen(false)} href={`#${id}`} className="block py-3 text-sm text-slate-300 hover:text-cyan-300">{label}</a></li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
