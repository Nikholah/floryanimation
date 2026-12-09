/**
 * Informations légales (mentions légales, politique de confidentialité, pied de page).
 * Source : annuaire des entreprises (recherche-entreprises.api.gouv.fr), consulté le 2026-11-05.
 */
export const LEGAL = {
    denomination: 'Flory Animation',
    forme: 'Association déclarée',
    siret: '822 373 395 00018',
    activite: 'Arts du spectacle vivant',
    // Adresse complète du siège : à confirmer avec la cliente (affichée seulement si elle le souhaite).
    // TODO : adresse postale du siège (rue)
    siegeVille: 'Saint-Étienne (42000)',
    // TODO : nom de la directrice ou du directeur de la publication (en général la présidente ou le président de l'association)
    directeurPublication: '',
};

/**
 * Hébergeur du site, selon l'endroit où il est construit : Cloudflare (Workers), sinon GitHub Pages.
 * Quand GitHub Pages sera désactivé, ne garder que Cloudflare.
 */
export const HEBERGEUR = import.meta.env.CLOUDFLARE
    ? {
          nom: 'Cloudflare, Inc. (service Cloudflare Workers)',
          adresse: '101 Townsend Street, San Francisco, CA 94107, États-Unis',
          site: 'https://www.cloudflare.com',
      }
    : {
          nom: 'GitHub, Inc. (service GitHub Pages)',
          adresse: '88 Colin P Kelly Jr Street, San Francisco, CA 94107, États-Unis',
          site: 'https://github.com',
      };
