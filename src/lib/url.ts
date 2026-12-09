/**
 * Préfixe un chemin interne avec le `base` configuré (GitHub Pages : /floryanimation/).
 * url('spectacles.html#spectacle-noel') -> '/floryanimation/spectacles.html#spectacle-noel'
 * Sur Cloudflare, qui redirige /spectacles.html vers /spectacles, l'extension est retirée :
 * liens, URL canoniques, hreflang et sitemap visent ainsi directement l'adresse finale.
 */
export function url(path = ''): string {
    const base = import.meta.env.BASE_URL.replace(/\/$/, '');
    let clean = path.replace(/^\//, '');
    if (import.meta.env.CLOUDFLARE) clean = clean.replace(/\.html(?=$|[?#])/, '');
    return clean ? `${base}/${clean}` : `${base}/`;
}
