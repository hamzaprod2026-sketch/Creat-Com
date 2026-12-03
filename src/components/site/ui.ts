const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-200 active:scale-[0.97] disabled:opacity-60 min-h-11";

export const btn = {
  primary: `${base} bg-primary text-primary-foreground px-6 py-3 hover:bg-magenta hover:shadow-lift`,
  accent: `${base} bg-magenta text-accent-foreground px-6 py-3 hover:brightness-110 hover:shadow-lift`,
  outline: `${base} border border-foreground/20 bg-card text-foreground px-6 py-3 hover:border-foreground`,
  whatsapp: `${base} bg-whatsapp text-whatsapp-foreground px-6 py-3 hover:brightness-110`,
  inkOutline: `${base} border border-ink-foreground/25 text-ink-foreground px-6 py-3 hover:bg-ink-foreground hover:text-ink`,
  inkSolid: `${base} bg-ink-foreground text-ink px-6 py-3 hover:bg-yellow`,
  sm: "!min-h-10 !px-4 !py-2 text-sm",
};

export const eyebrow = "inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground";
export const h2 = "font-display text-4xl font-extrabold leading-[1.02] md:text-5xl";
