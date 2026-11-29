import { useCallback } from "react";

export type Locale = "fr" | "en";

type Dict = Record<string, { fr: string; en: string }>;

const dict: Dict = {
  "empty.noTopics": {
    fr: "Rien à surveiller pour l'instant. Ajoutez un topic (Rust, LLM, WebGPU…) et Glint vous signalera ce qui bouge. Tout reste sur votre machine.",
    en: "Nothing to watch yet. Add a topic (Rust, LLMs, WebGPU…) and Glint will flag what's moving. Everything stays on your machine.",
  },
  "empty.upToDate": {
    fr: "À jour. Vous avez tout lu. Dernière récolte il y a {n} min ; Glint vous signalera la suite.",
    en: "Up to date. You've read everything. Last fetch {n} min ago; Glint will flag what comes next.",
  },
  "topic.erro.duplicate": {
    fr: "Vous suivez déjà « {topic} ».",
    en: 'You\'re already watching "{topic}".',
  },
  "topic.error.empty": {
    fr: "Saisissez un nom de topic.",
    en: "Enter a topic name.",
  },
  "topic.error.tooShort": {
    fr: "Un topic doit faire au moins 2 caractères.",
    en: "A topic needs at least 2 characters.",
  },
  "topic.delete.title": {
    fr: "Supprimer « {topic} » ?",
    en: 'Delete "{topic}"?',
  },
  "topic.delete.body": {
    fr: "{n, plural, one {La trend associée sera retirée} other {Les # trends associées seront retirées}} de cette machine. Cette action est définitive.",
    en: "{n, plural, one {The associated trend will be removed} other {The # associated trends will be removed}} from this machine. This can't be undone.",
  },
  "topic.added": {
    fr: "« {topic} » ajouté. Première récolte en cours…",
    en: '"{topic}" added. First fetch in progress…',
  },
  "banner.sourceDown": {
    fr: "« {source} » ne répond pas (délai dépassé). Les autres sources continuent ; vos trends restent lisibles.",
    en: '"{source}" isn\'t responding (timed out). Other sources keep running; your trends stay readable.',
  },
  "banner.rateLimit": {
    fr: "Limite de {source} atteinte. Reprise automatique à {time}. Les autres sources continuent.",
    en: "{source} rate limit reached. Resuming automatically at {time}. Other sources keep running.",
  },
  "banner.offline": {
    fr: "Connexion impossible. Glint réessaiera dans {n} min. Vos trends déjà reçues restent lisibles.",
    en: "Can't connect. Glint will retry in {n} min. Trends you already have stay readable.",
  },
};

function detectLocale(): Locale {
  const nav = navigator.language.toLowerCase();
  return nav.startsWith("fr") ? "fr" : "en";
}

function interpolate(
  template: string,
  vars: Record<string, string | number> = {},
): string {
  return template.replace(/\{(w+)\}/g, (_, key) => {
    const v = vars[key];
    return v === undefined ? `{${key}}` : String(v);
  });
}

export function useI18n() {
  const locale = detectLocale();
  const t = useCallback(
    (key: keyof typeof dict, vars?: Record<string, string | number>) =>
      interpolate(dict[key][locale], vars),
    [locale],
  );
  return { t, locale };
}
