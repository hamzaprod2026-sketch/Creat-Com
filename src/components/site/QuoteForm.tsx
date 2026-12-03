import { useEffect, useState, type FormEvent } from "react";
import { z } from "zod";
import { CheckCircle2, Paperclip } from "lucide-react";
import { REQUEST_TYPES, submitQuote, type RequestType } from "@/lib/contact";
import { btn } from "./ui";

const schema = z.object({
  nom: z.string().trim().min(2, "Veuillez indiquer votre nom.").max(100),
  societe: z.string().trim().max(120).optional(),
  telephone: z.string().trim().regex(/^[+0-9\s().-]{8,20}$/, "Veuillez indiquer un numéro de téléphone valide."),
  email: z.string().trim().email("Veuillez indiquer une adresse email valide.").max(255),
  type: z.enum(REQUEST_TYPES, { errorMap: () => ({ message: "Veuillez choisir un type de besoin." }) }),
  quantite: z.string().trim().max(60).optional(),
  message: z.string().trim().min(10, "Décrivez votre projet en quelques mots (10 caractères min.).").max(2000),
  consent: z.literal(true, { errorMap: () => ({ message: "Votre accord est nécessaire pour traiter la demande." }) }),
});

type Errors = Partial<Record<keyof z.infer<typeof schema>, string>>;

const field = "mt-1.5 w-full rounded-lg border border-input bg-card px-4 py-3 text-base outline-none transition focus:border-foreground focus:ring-2 focus:ring-ring/40 aria-[invalid=true]:border-destructive";
const label = "text-sm font-semibold";

export function QuoteForm() {
  const [type, setType] = useState<RequestType | "">("");
  const [errors, setErrors] = useState<Errors>({});
  const [done, setDone] = useState(false);

  useEffect(() => {
    const h = (e: Event) => {
      const t = (e as CustomEvent<RequestType | undefined>).detail;
      if (t) setType(t);
      setDone(false);
    };
    window.addEventListener("creatcom:quote", h);
    return () => window.removeEventListener("creatcom:quote", h);
  }, []);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const raw = {
      nom: fd.get("nom"), societe: fd.get("societe") || undefined, telephone: fd.get("telephone"),
      email: fd.get("email"), type: fd.get("type"), quantite: fd.get("quantite") || undefined,
      message: fd.get("message"), consent: fd.get("consent") === "on",
    };
    const r = schema.safeParse(raw);
    if (!r.success) {
      const errs: Errors = {};
      r.error.issues.forEach((i) => { const k = i.path[0] as keyof Errors; if (!errs[k]) errs[k] = i.message; });
      setErrors(errs);
      const first = Object.keys(errs)[0] ?? "";
      (e.currentTarget.elements.namedItem(first) as HTMLElement | null)?.focus();
      return;
    }
    setErrors({});
    const { consent: _c, ...payload } = r.data;
    submitQuote(payload);
    setDone(true);
    e.currentTarget.reset();
    setType("");
  };

  if (done) {
    return (
      <div role="status" className="rounded-2xl border border-border bg-card p-8 shadow-card md:p-10">
        <CheckCircle2 className="h-10 w-10 text-whatsapp" />
        <p className="mt-4 font-display text-2xl font-bold">Merci. Votre demande a bien été prise en compte.</p>
        <p className="mt-2 text-muted-foreground">Notre équipe vous contactera prochainement.</p>
        <p className="mt-4 text-sm text-muted-foreground">
          Votre demande a été préparée dans WhatsApp : pensez à valider l’envoi du message dans l’onglet qui s’est ouvert.
        </p>
        <button onClick={() => setDone(false)} className={`${btn.outline} mt-6`}>Nouvelle demande</button>
      </div>
    );
  }

  const err = (k: keyof Errors) => errors[k] && <p id={`${k}-err`} className="mt-1.5 text-sm font-medium text-destructive">{errors[k]}</p>;
  const a = (k: keyof Errors) => ({ "aria-invalid": !!errors[k], "aria-describedby": errors[k] ? `${k}-err` : undefined });

  return (
    <form noValidate onSubmit={onSubmit} className="grid gap-5 rounded-2xl border border-border bg-card p-6 shadow-card md:grid-cols-2 md:p-10">
      <div><label htmlFor="nom" className={label}>Nom *</label><input id="nom" name="nom" autoComplete="name" className={field} {...a("nom")} />{err("nom")}</div>
      <div><label htmlFor="societe" className={label}>Société</label><input id="societe" name="societe" autoComplete="organization" className={field} /></div>
      <div><label htmlFor="telephone" className={label}>Téléphone *</label><input id="telephone" name="telephone" type="tel" autoComplete="tel" className={field} {...a("telephone")} />{err("telephone")}</div>
      <div><label htmlFor="email" className={label}>Email *</label><input id="email" name="email" type="email" autoComplete="email" className={field} {...a("email")} />{err("email")}</div>
      <div>
        <label htmlFor="type" className={label}>Type de besoin *</label>
        <select id="type" name="type" value={type} onChange={(e) => setType(e.target.value as RequestType)} className={field} {...a("type")}>
          <option value="" disabled>Sélectionnez…</option>
          {REQUEST_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
        </select>
        {err("type")}
      </div>
      <div><label htmlFor="quantite" className={label}>Quantité estimée <span className="font-normal text-muted-foreground">(facultatif)</span></label><input id="quantite" name="quantite" className={field} /></div>
      <div className="md:col-span-2">
        <label htmlFor="message" className={label}>Message / description du projet *</label>
        <textarea id="message" name="message" rows={5} className={field} placeholder="Support recherché, quantités, contraintes…" {...a("message")} />
        {err("message")}
      </div>
      {/* Placeholder: file upload will be enabled once a storage/email service is connected. */}
      <p className="flex items-center gap-2 text-sm text-muted-foreground md:col-span-2">
        <Paperclip className="h-4 w-4" /> Vous avez un fichier (maquette, logo) ? Vous pourrez nous l’envoyer lors de notre échange.
      </p>
      <div className="md:col-span-2">
        <label className="flex items-start gap-3 text-sm">
          <input type="checkbox" name="consent" className="mt-0.5 h-5 w-5 accent-[var(--ink)]" {...a("consent")} />
          <span>J’accepte que mes informations soient utilisées afin de répondre à ma demande.</span>
        </label>
        {err("consent")}
      </div>
      <div className="flex flex-col gap-3 md:col-span-2 md:flex-row md:items-center md:justify-between">
        <p className="text-xs text-muted-foreground">La demande est transmise à Creat’Com via WhatsApp.</p>
        <button type="submit" className={btn.primary}>Envoyer ma demande</button>
      </div>
    </form>
  );
}
