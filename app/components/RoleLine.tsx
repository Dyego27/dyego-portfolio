"use client";

import { useEffect, useState } from "react";

const roles = ["Desenvolvedor front-end", "Estudante de Ciência da Computação"];

export default function RoleLine() {
  const [text, setText] = useState(roles[0]);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer: ReturnType<typeof setTimeout>;
    let role = 0;
    let length = roles[0].length;
    let deleting = true;

    function tick() {
      length += deleting ? -1 : 1;
      setText(roles[role].slice(0, length));
      if (length === 0) {
        role = (role + 1) % roles.length;
        deleting = false;
      } else if (length === roles[role].length) {
        deleting = true;
        timer = setTimeout(tick, 3200);
        return;
      }
      timer = setTimeout(tick, deleting ? 32 : 72);
    }

    function restart() {
      clearTimeout(timer);
      role = 0;
      length = roles[0].length;
      deleting = true;
      setText(roles[0]);
      if (!preference.matches) timer = setTimeout(tick, 3200);
    }
    restart();
    preference.addEventListener("change", restart);
    return () => {
      clearTimeout(timer);
      preference.removeEventListener("change", restart);
    };
  }, []);

  return <p className="role-line"><span className="sr-only">{roles.join(" e ").toLowerCase()}</span><span aria-hidden="true">{text}<i /></span></p>;
}
