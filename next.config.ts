import type { NextConfig } from "next";

/**
 * Antetele de securitate, in doua feluri.
 *
 * Tot ce e comun sta in `COMUNE`. Singura diferenta e `X-Frame-Options`, si are
 * un motiv precis: documentele din dosar se deschid intr-un `<iframe>`, in
 * propria noastra pagina, ca sa poata cenzorul citi lista de plata langa
 * constatare. `DENY` interzice incadrarea INCLUSIV pe aceeasi origine, deci
 * previzualizarea iesea cu „www.vosmart.ro refused to connect" — noi ne blocam
 * singuri. Ruta documentelor primeste `SAMEORIGIN`; de pe alt domeniu tot nu se
 * poate incadra, iar CSP-ul rutei intareste cu `frame-ancestors 'self'`.
 *
 * Regula generala EXCLUDE ruta documentelor prin cautare negativa. Fara excludere
 * s-ar potrivi amandoua, ar pleca doua antete `X-Frame-Options`, iar browserul ar
 * lua-o pe cea mai stricta — adica tot `DENY`.
 */
const COMUNE = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

// ── Articolele de blog unite în paginile care vând ───────────────────────────
// Search Console (04.09–02.12.2026): /firma-de-cenzorat și /cenzorat-blocuri stăteau pe
// locul ~74, /cenzorat-asociatii pe 19, îngropate de articole proprii pe aceeași
// întrebare (cum alegi firma, ce include serviciul, ce este cenzoratul…). Conținutul
// util a intrat în pagina care vinde; 301-ul păstrează vizitatorii și linkurile din
// afară. Articolele-model (raportul de cenzor etc.) rămân. Nu le scoate de aici și nu
// recrea slug-urile.
const ARTICOLE_UNITE: [string, string][] = [
  ["cum-alegi-firma-de-cenzorat", "/firma-de-cenzorat"],
  ["ce-includ-serviciile-de-cenzorat", "/firma-de-cenzorat"],
  ["intrebari-prima-discutie-cu-o-firma-de-cenzorat", "/firma-de-cenzorat"],
  ["firma-de-cenzorat-vs-cenzor-individual", "/firma-de-cenzorat"],
  ["cenzorat-ceccar-sau-fara-ceccar-ce-spune-legea", "/cenzorat-ceccar"],
  ["ce-este-cenzorat-asociatii-proprietari", "/cenzorat-asociatii"],
  ["cenzorat-asociatii-pas-cu-pas", "/cenzorat-asociatii"],
  ["cenzorat-blocuri-cu-ai-avantaje", "/cenzorat-blocuri"],
  ["cine-face-cenzorul-blocului-vecin-sau-firma", "/cenzorat-blocuri"],
  ["calcul-cost-cenzorat-pe-apartament-exemple", "/blog/costul-serviciilor-de-cenzorat"],
];

const nextConfig: NextConfig = {
  // `sharp` are binare native (libvips). Trecut prin bundler ar fi rescris in
  // JavaScript si si-ar pierde legatura cu ele; lasat extern, e cerut la rulare
  // asa cum e instalat. Il folosim la recodarea scanarilor — vezi
  // `lib/cenzorat/optimizare.ts`.
  serverExternalPackages: ["sharp"],

  // Raportul semnat se face ca PDF pe server (lib/cenzorat/raport-pdf.tsx), cu
  // fonturile din `public/fonts` citite de pe disc — altfel „ș" si „ț" ies goale.
  // `public/` nu intra singur in pachetul functiei; il cerem aici.
  outputFileTracingIncludes: {
    "/api/panou/dosare/[id]/trimite": ["./public/fonts/**"],
    "/api/panou/dosare/[id]/raport-pdf": ["./public/fonts/**"],
  },

  // `/clienti` era portalul clientilor, sters la restructurarea pe Admin + Corporate.
  // Google inca il cauta (Search Console: 404); clientul ajunge acum la autentificare.
  async redirects() {
    return [
      { source: "/clienti", destination: "/login", permanent: true },
      { source: "/clienti/:rest*", destination: "/login", permanent: true },
      ...ARTICOLE_UNITE.map(([din, spre]) => ({ source: `/blog/${din}`, destination: spre, permanent: true })),
    ];
  },

  async headers() {
    return [
      {
        source: "/api/panou/fisiere/:cale*",
        headers: [...COMUNE, { key: "X-Frame-Options", value: "SAMEORIGIN" }],
      },
      {
        source: "/((?!api/panou/fisiere).*)",
        headers: [...COMUNE, { key: "X-Frame-Options", value: "DENY" }],
      },
    ];
  },
};

export default nextConfig;
