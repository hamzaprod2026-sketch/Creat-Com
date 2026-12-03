import { useState } from "react";
import { MessageCircle, X } from "lucide-react";
import { openQuote, waLink, type RequestType } from "@/lib/contact";

/**
 * Modular chat launcher. Can be replaced later by Crisp, Tidio, Intercom or HubSpot
 * by swapping this component in the page layout.
 */
const CHOICES: { label: string; quote?: RequestType; wa?: string }[] = [
  { label: "Demander un devis", quote: "Autre demande" },
  { label: "Obtenir des informations", wa: "Bonjour Creat’Com, je souhaite obtenir des informations." },
  { label: "Parler de mon projet", wa: "Bonjour Creat’Com, je souhaite vous parler de mon projet." },
  { label: "Proposer un partenariat", quote: "Partenariat" },
  { label: "Autre demande", wa: "Bonjour Creat’Com, j’ai une demande." },
];

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  return (
    <div className="fixed bottom-20 right-4 z-50 md:bottom-6 md:right-6">
      {open && (
        <div role="dialog" aria-label="Assistance Creat’Com" className="mb-3 w-[min(20rem,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-border bg-card shadow-lift animate-in fade-in slide-in-from-bottom-2">
          <div className="cmyk-bar h-1" />
          <div className="p-5">
            <p className="font-display text-lg font-bold">Bonjour 👋 Comment pouvons-nous vous aider ?</p>
            <ul className="mt-4 grid gap-2">
              {CHOICES.map((c) => (
                <li key={c.label}>
                  {c.wa ? (
                    <a href={waLink(c.wa)} target="_blank" rel="noopener noreferrer" className="block rounded-lg border border-border px-4 py-2.5 text-sm font-medium transition hover:border-foreground hover:bg-muted">{c.label}</a>
                  ) : (
                    <button onClick={() => { setOpen(false); openQuote(c.quote); }} className="w-full rounded-lg border border-border px-4 py-2.5 text-left text-sm font-medium transition hover:border-foreground hover:bg-muted">{c.label}</button>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
      <div className="flex justify-end">
        <button onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? "Fermer l’assistance" : "Ouvrir l’assistance"} className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lift transition hover:scale-105 hover:bg-magenta">
          {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
        </button>
      </div>
    </div>
  );
}
