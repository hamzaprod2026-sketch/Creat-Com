export const PHONE_DISPLAY = "+212 678 986 140";
export const PHONE_TEL = "tel:+212678986140";
export const WA_NUMBER = "212678986140";
export const WA_DEFAULT_MSG =
  "Bonjour Creat’Com, je souhaite obtenir des informations / un devis pour un projet.";

export const waLink = (msg: string = WA_DEFAULT_MSG) =>
  `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;

export const ADDRESS_LINES = ["Quartier Sidi Maarouf", "GH 46, imm. 414", "20190 Casablanca", "Maroc"];

export const REQUEST_TYPES = [
  "Impression numérique",
  "Sérigraphie",
  "Objets publicitaires",
  "Partenariat",
  "Autre demande",
] as const;
export type RequestType = (typeof REQUEST_TYPES)[number];

/** Event used to open the quote form with a preselected request type. */
export const openQuote = (type?: RequestType) => {
  window.dispatchEvent(new CustomEvent("creatcom:quote", { detail: type }));
  document.getElementById("devis")?.scrollIntoView({ behavior: "smooth" });
};

export interface QuotePayload {
  nom: string;
  societe?: string | undefined;
  telephone: string;
  email: string;
  type: RequestType;
  quantite?: string | undefined;
  message: string;
}

/**
 * PLACEHOLDER — no email/backend service is connected yet.
 * For now the request is forwarded through WhatsApp (opened in a new tab)
 * so it really reaches Creat’Com. Replace this function body with a call
 * to an email/CRM service when one is available.
 */
export function submitQuote(p: QuotePayload): { channel: "whatsapp"; url: string } {
  const lines = [
    "Bonjour Creat’Com, voici ma demande de devis :",
    `• Nom : ${p.nom}`,
    p.societe ? `• Société : ${p.societe}` : null,
    `• Téléphone : ${p.telephone}`,
    `• Email : ${p.email}`,
    `• Type de besoin : ${p.type}`,
    p.quantite ? `• Quantité estimée : ${p.quantite}` : null,
    `• Projet : ${p.message}`,
  ].filter(Boolean);
  const url = waLink(lines.join("\n"));
  window.open(url, "_blank", "noopener,noreferrer");
  return { channel: "whatsapp", url };
}

/** Future real-work gallery. Fill with real Creat’Com photos only. */
export interface Realisation {
  photo: string;
  categorie: string;
  titre: string;
  description: string;
}
export const REALISATIONS: Realisation[] = [];
