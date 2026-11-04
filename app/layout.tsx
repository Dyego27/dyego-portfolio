import type { Metadata } from "next";
import "./globals.css";
import Navbar from "./components/Navbar";

export const metadata: Metadata = {
  title: "Dyego Luis Mendonça | Desenvolvedor front-end",
  description: "Conheça os projetos, tecnologias e trajetória de Dyego Luis Mendonça, desenvolvedor front-end e estudante de Ciência da Computação.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body className="antialiased">
        <a href="#conteudo" className="skip-link">Pular para o conteúdo</a>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
