"use client";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
const links = [["About","about"],["Work","work"],["Services","services"],["Process","process"],["Contact","contact"]];
export default function Nav() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const close = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      document.querySelector<HTMLButtonElement>('[aria-controls="menu"]')?.focus();
    };
    addEventListener("keydown", close);
    return () => removeEventListener("keydown", close);
  }, [open]);
  return (<header className="sticky top-0 z-20 border-b border-line bg-ink/90 backdrop-blur">
    <nav aria-label="Main" className="wrap flex h-16 items-center justify-between">
      <a href="/" className="py-2.5 font-semibold tracking-wide">AETHEL ARCHON</a>
      <button className="grid size-11 place-items-center md:hidden" aria-expanded={open} aria-controls="menu" aria-label="Menu" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      <ul id="menu" className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-16 flex-col border-b border-line bg-ink p-5 md:static md:flex md:flex-row md:gap-8 md:border-0 md:p-0`}>
        {links.map(([l, id]) => <li key={id}><a className="block py-3 text-mute hover:text-white md:py-2.5" href={`/#${id}`} onClick={() => setOpen(false)}>{l}</a></li>)}
      </ul>
    </nav></header>);
}
