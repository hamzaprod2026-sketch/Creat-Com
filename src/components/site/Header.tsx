import { useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { PHONE_DISPLAY, PHONE_TEL, openQuote, waLink } from "@/lib/contact";
import { WhatsAppIcon, Wordmark } from "./Icons";
import { btn } from "./ui";

const NAV = [
  ["Accueil", "#accueil"],
  ["Expertises", "#expertises"],
  ["À propos", "#a-propos"],
  ["Notre approche", "#approche"],
  ["FAQ", "#faq"],
  ["Contact", "#contact"],
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-5 py-3 lg:px-8">
        <a href="#accueil" aria-label="Creat’Com — accueil"><Wordmark /></a>
        <nav aria-label="Navigation principale" className="hidden xl:block">
          <ul className="flex items-center gap-7 text-sm font-medium">
            {NAV.map(([l, h]) => (
              <li key={h}><a href={h} className="text-muted-foreground transition-colors hover:text-foreground">{l}</a></li>
            ))}
          </ul>
        </nav>
        <div className="hidden items-center gap-3 lg:flex">
          <a href={PHONE_TEL} className="flex items-center gap-2 text-sm font-semibold hover:text-magenta">
            <Phone className="h-4 w-4" /> {PHONE_DISPLAY}
          </a>
          <a href={waLink()} target="_blank" rel="noopener noreferrer" className={`${btn.whatsapp} ${btn.sm}`}>
            <WhatsAppIcon /> WhatsApp
          </a>
          <button onClick={() => openQuote()} className={`${btn.primary} ${btn.sm}`}>Demander un devis</button>
        </div>
        <div className="flex items-center gap-2 lg:hidden">
          <a href={waLink()} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="flex h-11 w-11 items-center justify-center rounded-full bg-whatsapp text-whatsapp-foreground">
            <WhatsAppIcon className="h-5 w-5" />
          </a>
          <button aria-label={open ? "Fermer le menu" : "Ouvrir le menu"} aria-expanded={open} onClick={() => setOpen(!open)} className="flex h-11 w-11 items-center justify-center rounded-full border border-border">
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      {open && (
        <nav aria-label="Navigation mobile" className="border-t border-border bg-background px-5 pb-6 lg:hidden">
          <ul className="flex flex-col py-2">
            {NAV.map(([l, h]) => (
              <li key={h}><a href={h} onClick={() => setOpen(false)} className="block border-b border-border/60 py-3.5 font-display text-lg font-bold">{l}</a></li>
            ))}
          </ul>
          <div className="mt-4 grid gap-3">
            <button onClick={() => { setOpen(false); openQuote(); }} className={btn.primary}>Demander un devis</button>
            <a href={PHONE_TEL} className={btn.outline}><Phone className="h-4 w-4" /> {PHONE_DISPLAY}</a>
          </div>
        </nav>
      )}
    </header>
  );
}
