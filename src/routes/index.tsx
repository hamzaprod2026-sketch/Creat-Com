import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, MapPin, Phone, FileText } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Header } from "@/components/site/Header";
import { QuoteForm } from "@/components/site/QuoteForm";
import { ChatWidget } from "@/components/site/ChatWidget";
import { Reveal } from "@/components/site/Reveal";
import { WhatsAppIcon, Wordmark } from "@/components/site/Icons";
import { btn, eyebrow, h2 } from "@/components/site/ui";
import { ADDRESS_LINES, PHONE_DISPLAY, PHONE_TEL, REALISATIONS, openQuote, waLink, type RequestType } from "@/lib/contact";
import heroImg from "@/assets/hero-print.jpg";
import imgNum from "@/assets/exp-numerique.jpg";
import imgSeri from "@/assets/exp-serigraphie.jpg";
import imgObj from "@/assets/exp-objets.jpg";

const TITLE = "Creat’Com Casablanca | Impression numérique, sérigraphie & objets publicitaires";
const DESC = "Creat’Com à Casablanca : impression numérique, sérigraphie et objets publicitaires. Contactez-nous pour présenter votre projet et demander un devis.";

const FAQ = [
  ["Quels services propose Creat’Com ?", "Creat’Com exerce dans l’impression numérique, la sérigraphie et les objets publicitaires."],
  ["Où se trouve Creat’Com ?", "Creat’Com est située dans le quartier Sidi Maarouf à Casablanca (GH 46, imm. 414, 20190 Casablanca)."],
  ["Comment demander un devis ?", "Vous pouvez utiliser le formulaire du site, nous appeler au +212 678 986 140 ou démarrer une conversation WhatsApp."],
  ["Puis-je vous contacter pour un besoin spécifique ?", "Oui. Décrivez-nous précisément votre projet (support, quantités, contraintes) afin que Creat’Com puisse étudier votre demande."],
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Creat’Com",
  description: DESC,
  telephone: "+212678986140",
  foundingDate: "2010",
  address: { "@type": "PostalAddress", streetAddress: "Quartier Sidi Maarouf, GH 46, imm. 414", postalCode: "20190", addressLocality: "Casablanca", addressCountry: "MA" },
};
const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "fr_MA" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESC },
    ],
    // Canonical placeholder — replace with the final domain before going live.
    links: [{ rel: "canonical", href: "https://www.creatcom.ma/" }],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(jsonLd) },
      { type: "application/ld+json", children: JSON.stringify(faqLd) },
    ],
  }),
  component: Index,
});

const EXPERTISES: { title: string; text: string; cta: string; img: string; alt: string; color: string; type: RequestType }[] = [
  { title: "Impression numérique", text: "Des solutions d’impression pour donner forme à vos supports de communication professionnels.", cta: "Demander un devis", img: imgNum, alt: "Illustration : supports imprimés en impression numérique", color: "bg-cyan", type: "Impression numérique" },
  { title: "Sérigraphie", text: "Une expertise dédiée au marquage et à la personnalisation de vos supports.", cta: "Parler de mon projet", img: imgSeri, alt: "Illustration : raclette passant l’encre sur un écran de sérigraphie", color: "bg-magenta", type: "Sérigraphie" },
  { title: "Objets publicitaires", text: "Des objets personnalisés pour accompagner vos opérations de communication et renforcer la visibilité de votre marque.", cta: "Demander des informations", img: imgObj, alt: "Illustration : objets vierges à personnaliser (tasse, sac, casquette, carnet)", color: "bg-yellow", type: "Objets publicitaires" },
];

const UNIVERS = [
  ["Communication imprimée", "Supports papier pour présenter votre activité.", "bg-cyan"],
  ["Personnalisation", "Marquage à l’image de votre marque.", "bg-magenta"],
  ["Communication promotionnelle", "Objets et supports pour vos opérations.", "bg-yellow"],
  ["Entreprises & événements", "Supports pour vos équipes, salons et rencontres.", "bg-ink"],
];

const STEPS = [
  ["01", "Décrivez votre besoin", "Expliquez-nous le support recherché, les quantités et vos contraintes."],
  ["02", "Échange sur le projet", "Nous échangeons avec vous afin de préciser votre demande."],
  ["03", "Proposition", "Une proposition adaptée peut ensuite être préparée selon les caractéristiques du projet."],
  ["04", "Réalisation", "Après validation, le projet passe en réalisation selon les modalités convenues."],
];

function CropMarks() {
  return (
    <>
      {["left-0 top-0 border-l border-t", "right-0 top-0 border-r border-t", "left-0 bottom-0 border-l border-b", "right-0 bottom-0 border-r border-b"].map((c) => (
        <span key={c} aria-hidden="true" className={`absolute h-5 w-5 border-foreground/40 ${c}`} />
      ))}
    </>
  );
}

function Index() {
  const year = new Date().getFullYear();
  return (
    <>
      <Header />
      <main>
        {/* HERO */}
        <section id="accueil" className="relative overflow-hidden">
          <div aria-hidden="true" className="halftone pointer-events-none absolute -left-10 top-10 h-72 w-72 text-cyan/30" />
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-16 pt-10 md:pt-16 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:px-8 lg:pb-24">
            <div className="relative">
              <p className={eyebrow}><span className="cmyk-bar h-2 w-8 rounded-full" />Impression & communication visuelle • Casablanca</p>
              <h1 className="mt-6 font-display text-[2.6rem] font-extrabold leading-[0.98] sm:text-6xl lg:text-7xl">
                Donnez vie à vos supports de <span className="relative whitespace-nowrap">communication<span aria-hidden="true" className="absolute -bottom-1 left-0 h-3 w-full -skew-x-6 bg-yellow/70 -z-10" /></span>.
              </h1>
              <p className="mt-6 max-w-xl text-lg text-muted-foreground md:text-xl">
                Creat’Com accompagne vos besoins en impression numérique, sérigraphie et objets publicitaires à Casablanca.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <button onClick={() => openQuote()} className={btn.primary}>Demander un devis <ArrowRight className="h-4 w-4" /></button>
                <a href={waLink()} target="_blank" rel="noopener noreferrer" className={btn.outline}><WhatsAppIcon className="h-4 w-4 text-whatsapp" /> Nous contacter sur WhatsApp</a>
              </div>
              <p className="mt-6 text-sm font-semibold tracking-wide text-muted-foreground">Creat’Com • Casablanca • Depuis 2010</p>
            </div>
            <div className="relative p-4">
              <CropMarks />
              <div className="relative overflow-hidden rounded-xl">
                <img src={heroImg} width={1280} height={1440} alt="Atelier d’impression : traceur grand format et piles de supports imprimés (photo d’illustration)" className="aspect-[4/4.2] w-full object-cover" fetchPriority="high" />
              </div>
              <div className="absolute -bottom-2 left-0 flex gap-1.5 rounded-full bg-card px-3 py-2 shadow-card" aria-hidden="true">
                <span className="h-3 w-3 rounded-full bg-cyan" /><span className="h-3 w-3 rounded-full bg-magenta" /><span className="h-3 w-3 rounded-full bg-yellow" /><span className="h-3 w-3 rounded-full bg-ink" />
              </div>
            </div>
          </div>
        </section>

        {/* EXPERTISES */}
        <section id="expertises" className="border-t border-border py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <Reveal className="grid gap-6 md:grid-cols-2 md:items-end">
              <div><p className={eyebrow}>01 — Expertises</p><h2 className={`${h2} mt-4`}>Nos expertises</h2></div>
              <p className="text-lg text-muted-foreground">Creat’Com est votre interlocuteur à Casablanca pour la réalisation de supports de communication imprimés et personnalisés : impression numérique, sérigraphie et objets publicitaires.</p>
            </Reveal>
            <div className="mt-14 grid gap-6 md:grid-cols-3">
              {EXPERTISES.map((e, i) => (
                <Reveal key={e.title} delay={i * 100}>
                  <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-lift">
                    <div className="relative overflow-hidden">
                      <img src={e.img} alt={e.alt} width={1024} height={768} loading="lazy" className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105" />
                      <span className={`absolute left-0 top-0 h-1.5 w-full ${e.color}`} aria-hidden="true" />
                    </div>
                    <div className="flex flex-1 flex-col p-7">
                      <h3 className="font-display text-2xl font-bold">{e.title}</h3>
                      <p className="mt-3 flex-1 text-muted-foreground">{e.text}</p>
                      <button onClick={() => openQuote(e.type)} className="mt-6 inline-flex items-center gap-2 self-start font-semibold underline-offset-4 hover:underline">
                        {e.cta} <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </button>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
            <p className="mt-6 text-xs text-muted-foreground">Photographies d’illustration du métier.</p>
          </div>
        </section>

        {/* À PROPOS */}
        <section id="a-propos" className="bg-secondary py-20 md:py-28">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-2 lg:gap-20 lg:px-8">
            <Reveal>
              <p className={eyebrow}>02 — À propos</p>
              <h2 className={`${h2} mt-4`}>Creat’Com, votre partenaire impression à Casablanca</h2>
            </Reveal>
            <Reveal delay={100}>
              <p className="text-lg leading-relaxed">
                Implantée à Casablanca et créée en 2010, Creat’Com exerce dans les métiers de l’impression numérique, de la sérigraphie et des objets publicitaires. L’entreprise accompagne les demandes de communication imprimée et de personnalisation avec un contact direct et une approche adaptée à chaque projet.
              </p>
              <dl className="mt-10 grid grid-cols-3 divide-x divide-border border-y border-border">
                {[["Création", "2010"], ["Implantation", "Casablanca"], ["Expertises", "3"]].map(([k, v]) => (
                  <div key={k} className="px-3 py-6 first:pl-0">
                    <dt className="text-xs font-bold uppercase tracking-widest text-muted-foreground">{k}</dt>
                    <dd className="mt-2 font-display text-2xl font-extrabold md:text-3xl">{v}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </section>

        {/* VOTRE PROJET */}
        <section className="py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <Reveal className="max-w-3xl">
              <p className={eyebrow}>03 — Votre projet</p>
              <h2 className={`${h2} mt-4`}>Un besoin, un projet, une solution à définir ensemble</h2>
            </Reveal>
            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {UNIVERS.map(([t, d, c], i) => (
                <Reveal key={t} delay={i * 80}>
                  <div className="group relative h-full overflow-hidden rounded-2xl border border-border bg-card p-7 transition hover:border-foreground">
                    <span aria-hidden="true" className={`absolute -right-8 -top-8 h-24 w-24 rounded-full opacity-90 mix-blend-multiply transition-transform duration-500 group-hover:scale-125 ${c}`} />
                    <p className="relative font-display text-xs font-bold text-muted-foreground">0{i + 1}</p>
                    <h3 className="relative mt-10 font-display text-xl font-bold">{t}</h3>
                    <p className="relative mt-2 text-sm text-muted-foreground">{d}</p>
                  </div>
                </Reveal>
              ))}
            </div>
            <Reveal className="mt-10 flex flex-col items-start justify-between gap-6 rounded-2xl border border-dashed border-foreground/25 p-7 md:flex-row md:items-center">
              <p className="max-w-2xl text-lg">Vous avez un besoin spécifique ? Décrivez-nous votre projet et recevez une réponse adaptée.</p>
              <button onClick={() => openQuote()} className={btn.primary}>Décrire mon projet <ArrowRight className="h-4 w-4" /></button>
            </Reveal>
          </div>
        </section>

        {/* RÉALISATIONS — hidden until real Creat’Com photos are added to REALISATIONS */}
        {REALISATIONS.length > 0 && (
          <section id="realisations" className="py-20">
            <div className="mx-auto max-w-7xl px-5 lg:px-8">
              <h2 className={h2}>Nos réalisations</h2>
              <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {REALISATIONS.map((r) => (
                  <figure key={r.titre} className="overflow-hidden rounded-2xl border border-border bg-card">
                    <img src={r.photo} alt={r.titre} loading="lazy" className="aspect-[4/3] w-full object-cover" />
                    <figcaption className="p-5"><p className="text-xs font-bold uppercase text-muted-foreground">{r.categorie}</p><p className="mt-1 font-display text-lg font-bold">{r.titre}</p><p className="mt-1 text-sm text-muted-foreground">{r.description}</p></figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* MÉTHODE */}
        <section id="approche" className="border-t border-border py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <Reveal><p className={eyebrow}>04 — Notre approche</p><h2 className={`${h2} mt-4`}>Votre projet en quelques étapes</h2></Reveal>
            <ol className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-4">
              {STEPS.map(([n, t, d], i) => (
                <li key={n} className="bg-background p-7">
                  <Reveal delay={i * 100}>
                    <p className="font-display text-5xl font-extrabold text-foreground/15">{n}</p>
                    <h3 className="mt-6 font-display text-xl font-bold">{t}</h3>
                    <p className="mt-2 text-muted-foreground">{d}</p>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* CONVERSION */}
        <section className="px-5 lg:px-8">
          <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-ink px-6 py-16 text-ink-foreground md:px-16 md:py-20">
            <div aria-hidden="true" className="halftone absolute -right-10 -top-10 h-80 w-80 text-magenta/40" />
            <div aria-hidden="true" className="absolute bottom-0 left-0 h-1.5 w-full cmyk-bar" />
            <Reveal className="relative max-w-3xl">
              <h2 className="font-display text-4xl font-extrabold leading-[1.02] md:text-6xl">Un projet d’impression ou de personnalisation ?</h2>
              <p className="mt-5 text-lg text-ink-muted">Parlez-nous de votre besoin et demandez votre devis à Creat’Com.</p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <button onClick={() => openQuote()} className={btn.inkSolid}>Demander un devis</button>
                <a href={waLink()} target="_blank" rel="noopener noreferrer" className={btn.whatsapp}><WhatsAppIcon /> WhatsApp</a>
                <a href={PHONE_TEL} className={btn.inkOutline}><Phone className="h-4 w-4" /> Appeler le {PHONE_DISPLAY}</a>
              </div>
            </Reveal>
          </div>
        </section>

        {/* DEVIS */}
        <section id="devis" className="py-20 md:py-28">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
            <Reveal>
              <p className={eyebrow}>05 — Devis</p>
              <h2 className={`${h2} mt-4`}>Demandez votre devis</h2>
              <p className="mt-5 text-lg text-muted-foreground">Décrivez votre besoin : nous revenons vers vous pour préciser votre demande d’impression ou de personnalisation à Casablanca.</p>
              <div className="mt-8 space-y-3 text-sm">
                <a href={PHONE_TEL} className="flex items-center gap-3 font-semibold hover:text-magenta"><Phone className="h-4 w-4" /> {PHONE_DISPLAY}</a>
                <a href={waLink()} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 font-semibold hover:text-whatsapp"><WhatsAppIcon /> Écrire sur WhatsApp</a>
              </div>
            </Reveal>
            <Reveal delay={100}><QuoteForm /></Reveal>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="border-t border-border bg-secondary py-20 md:py-28">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
            <Reveal><p className={eyebrow}>06 — FAQ</p><h2 className={`${h2} mt-4`}>Questions fréquentes</h2></Reveal>
            <Accordion type="single" collapsible className="w-full">
              {FAQ.map(([q, a], i) => (
                <AccordionItem key={q} value={`q${i}`} className="border-foreground/15">
                  <AccordionTrigger className="py-6 text-left font-display text-lg font-bold hover:no-underline">{q}</AccordionTrigger>
                  <AccordionContent className="pb-6 text-base text-muted-foreground">{a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="py-20 md:py-28">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-2 lg:px-8">
            <Reveal>
              <p className={eyebrow}>07 — Contact</p>
              <h2 className={`${h2} mt-4`}>Contactez Creat’Com</h2>
              <address className="mt-8 not-italic">
                <p className="font-display text-xl font-bold">Creat’Com</p>
                <p className="mt-2 flex gap-3 text-muted-foreground"><MapPin className="mt-1 h-4 w-4 shrink-0 text-foreground" /><span>{ADDRESS_LINES.map((l) => <span key={l} className="block">{l}</span>)}</span></p>
                <p className="mt-4 flex items-center gap-3"><Phone className="h-4 w-4" /><a href={PHONE_TEL} className="font-semibold hover:text-magenta">{PHONE_DISPLAY}</a></p>
              </address>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={PHONE_TEL} className={btn.outline}><Phone className="h-4 w-4" /> Appeler</a>
                <a href={waLink()} target="_blank" rel="noopener noreferrer" className={btn.whatsapp}><WhatsAppIcon /> WhatsApp</a>
                <button onClick={() => openQuote()} className={btn.primary}>Demander un devis</button>
              </div>
              <div className="mt-10 rounded-2xl border border-border bg-card p-6">
                <p className="font-display text-lg font-bold">Vous souhaitez proposer un partenariat ?</p>
                <button onClick={() => openQuote("Partenariat")} className={`${btn.outline} ${btn.sm} mt-4`}>Proposer un partenariat</button>
              </div>
            </Reveal>
            {/* Map placeholder — verify the pin matches the exact address before production. */}
            <Reveal delay={100} className="relative min-h-80 overflow-hidden rounded-2xl border border-border bg-secondary">
              <div aria-hidden="true" className="halftone absolute inset-0 text-foreground/10" />
              <div className="relative flex h-full min-h-80 flex-col items-center justify-center p-8 text-center">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-magenta text-accent-foreground shadow-lift"><MapPin className="h-6 w-6" /></span>
                <p className="mt-5 font-display text-xl font-bold">Sidi Maarouf, Casablanca</p>
                <p className="mt-1 text-sm text-muted-foreground">Emplacement réservé à la carte interactive</p>
                <a href="https://www.google.com/maps/search/?api=1&query=Sidi+Maarouf+GH+46+imm+414+20190+Casablanca" target="_blank" rel="noopener noreferrer" className={`${btn.outline} ${btn.sm} mt-5`}>Ouvrir dans Google Maps <ArrowUpRight className="h-4 w-4" /></a>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-ink pb-24 text-ink-foreground md:pb-0">
        <div className="cmyk-bar h-1.5" />
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 md:grid-cols-4 lg:px-8">
          <div className="md:col-span-2">
            <Wordmark invert />
            <p className="mt-4 max-w-sm text-ink-muted">Impression numérique, sérigraphie et objets publicitaires à Casablanca, depuis 2010.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={waLink()} target="_blank" rel="noopener noreferrer" className={`${btn.whatsapp} ${btn.sm}`}><WhatsAppIcon /> WhatsApp</a>
              <button onClick={() => openQuote()} className={`${btn.inkSolid} ${btn.sm}`}>Demander un devis</button>
            </div>
          </div>
          <nav aria-label="Pied de page">
            <p className="text-xs font-bold uppercase tracking-widest text-ink-muted">Navigation</p>
            <ul className="mt-4 space-y-2">
              {[["Accueil", "#accueil"], ["Expertises", "#expertises"], ["À propos", "#a-propos"], ["Notre approche", "#approche"], ["FAQ", "#faq"], ["Contact", "#contact"]].map(([l, h]) => (
                <li key={h}><a href={h} className="hover:text-yellow">{l}</a></li>
              ))}
            </ul>
          </nav>
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-ink-muted">Contact</p>
            <a href={PHONE_TEL} className="mt-4 block font-semibold hover:text-yellow">{PHONE_DISPLAY}</a>
            <p className="mt-3 text-sm text-ink-muted">{ADDRESS_LINES.join(", ")}</p>
          </div>
        </div>
        <div className="border-t border-ink-foreground/10">
          <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-6 text-xs text-ink-muted md:flex-row md:items-center md:justify-between lg:px-8">
            <p>Creat’Com — SARL · RC 214487 Casablanca · ICE 001745742000079</p>
            <ul className="flex gap-5">
              <li><a href="#" className="hover:text-ink-foreground">Mentions légales</a></li>
              <li><a href="#" className="hover:text-ink-foreground">Politique de confidentialité</a></li>
              <li><a href="#" className="hover:text-ink-foreground">Cookies</a></li>
            </ul>
            <p>© {year} Creat’Com. Tous droits réservés.</p>
          </div>
        </div>
      </footer>

      {/* Mobile sticky action bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-border bg-background/95 backdrop-blur md:hidden">
        <a href={PHONE_TEL} className="flex flex-col items-center gap-1 py-2.5 text-xs font-semibold"><Phone className="h-5 w-5" />Appeler</a>
        <a href={waLink()} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-1 py-2.5 text-xs font-semibold text-whatsapp"><WhatsAppIcon className="h-5 w-5" />WhatsApp</a>
        <button onClick={() => openQuote()} className="flex flex-col items-center gap-1 bg-primary py-2.5 text-xs font-semibold text-primary-foreground"><FileText className="h-5 w-5" />Devis</button>
      </div>

      <ChatWidget />
    </>
  );
}
