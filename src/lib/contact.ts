import { pageUrl, type Lang } from '../i18n/ui';

/** Coordonnées de contact, à réutiliser partout (header, hero, cartes, footer). */
export const PHONE_DISPLAY = '06 67 78 54 19';
export const PHONE_INTL = '+33 6 67 78 54 19';
export const PHONE_HREF = 'tel:+33667785419';
export const EMAIL = 'floryanimation@free.fr';
export const INSTAGRAM_URL = 'https://www.instagram.com/floryanimation/';
export const YOUTUBE_URL = 'https://www.youtube.com/@amzell2790';

/**
 * Clé d'accès Web3Forms (formulaires Devis et Avis), formulaire « Site Flory Animation »
 * du compte Web3Forms floryanimation@free.fr (créé le 2026-12-09) : les envois arrivent sur cette adresse.
 * Cette clé est publique par conception : elle peut figurer dans le code.
 * Si elle est vide, le formulaire ouvre un email prérempli à la place (repli).
 */
export const WEB3FORMS_ACCESS_KEY = 'db136bad-fd5e-4e1f-a2e0-d7587c72aa9e';

/**
 * Lien direct pour laisser un avis Google, à renseigner une fois la fiche Google Business Profile créée.
 * Tant qu'il est vide, le bouton n'apparaît pas sur la page Avis.
 */
// TODO : coller le lien d'avis Google
export const GOOGLE_REVIEW_URL = '';

/**
 * Prestations proposées dans la liste du formulaire de devis.
 * - id : identifiant passé dans l'URL (devis.html?prestation=<id>) pour présélectionner la prestation ;
 * - fr : libellé envoyé à la cliente dans l'email (toujours en français) et affiché en français ;
 * - en : libellé affiché sur la version anglaise du formulaire.
 */
export const PRESTATIONS_DEVIS = [
    { id: 'bubble-magic-show', fr: 'Bubble Magic Show', en: 'Bubble Magic Show' },
    { id: 'la-valise', fr: 'La Valise', en: 'La Valise (The Suitcase)' },
    { id: 'carnaval', fr: 'Spectacle Carnaval', en: 'Carnival show' },
    { id: 'nani-la-lutine', fr: 'Noël : Nani la Lutine', en: 'Christmas: Nani la Lutine (Nani the Elf)' },
    { id: 'bulles-de-noel', fr: 'Noël : Bulles de Noël', en: 'Christmas: Bulles de Noël (Christmas Bubbles)' },
    { id: 'jardin-des-bulles', fr: 'Le Jardin des Bulles', en: 'The Bubble Garden' },
    { id: 'atelier-bulles', fr: 'Atelier Bulles de Savon', en: 'Soap Bubble Workshop' },
    { id: 'mariage-instant-precieux', fr: 'Mariage, formule Instant Précieux', en: 'Wedding, Instant Précieux package' },
    { id: 'mariage-eclat-de-bulles', fr: 'Mariage, formule Éclat de Bulles', en: 'Wedding, Éclat de Bulles package' },
    { id: 'mariage-prestige', fr: 'Mariage, formule Prestige', en: 'Wedding, Prestige package' },
    { id: 'dans-ma-bulle', fr: 'Dans ma bulle', en: 'Inside My Bubble' },
] as const;

export type PrestationId = (typeof PRESTATIONS_DEVIS)[number]['id'];

/**
 * Lien « Demander un devis » : page du formulaire (dans la langue demandée),
 * avec la prestation présélectionnée.
 */
export function devisHref(prestation?: PrestationId, lang: Lang = 'fr'): string {
    const base = pageUrl('devis', lang);
    return prestation ? `${base}?prestation=${prestation}` : base;
}
