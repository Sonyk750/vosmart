import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Ecosistem } from "@/app/components/Ecosistem";

const canonical = "https://www.vosmart.ro/cenzorat-asociatii"

export const metadata: Metadata = {
  title: "Cenzorat asociații de proprietari — România, din București",
  description:
    "Cenzorat asociații de proprietari în toată România: verificări financiar-contabile, rapoarte de cenzor clare și analiză asistată de AI.",
  alternates: { canonical },
  openGraph: {
    type: "website",
    locale: "ro_RO",
    url: canonical,
    title: "Cenzorat pentru asociații de proprietari | VoSmart",
    description:
      "Verificări financiar-contabile, raportare online și analiză asistată de AI, cu validare umană.",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "VoSmart — cenzorat asociații de proprietari" }],
  },
}

const checks = [
  ["Documente și plăți", "Facturi, chitanțe, ordine de plată, extrase bancare și documentele justificative aferente."],
  ["Casă și bancă", "Registrul de casă, disponibilul în numerar, operațiunile bancare și concordanța soldurilor."],
  ["Liste de întreținere", "Repartizarea cheltuielilor, fișele apartamentelor, încasările și eventualele penalități."],
  ["Fondurile asociației", "Fondul de rulment, fondul de reparații și celelalte fonduri aprobate de proprietari."],
  ["Furnizori și obligații", "Plățile către furnizori, contractele relevante și obligațiile declarative ale asociației."],
  ["Raportare și trasabilitate", "Observații documentate, neconcordanțe identificate și recomandări ușor de urmărit."],
]

const steps = [
  ["01", "Preluăm documentele", "Stabilim perioada verificată și setul de documente necesare."],
  ["02", "Analizăm operațiunile", "Verificăm înregistrările, soldurile, plățile, listele și documentele suport."],
  ["03", "Clarificăm diferențele", "Solicităm explicații sau documente suplimentare pentru situațiile neclare."],
  ["04", "Emitem raportul", "Livrăm concluziile și recomandările într-un raport accesibil online."],
]

// ── Conținut preluat din articolele unite în pagină (04.12.2026) ──
// Search Console (04.09–02.12.2026): pagina era concurată pe „cenzor asociație…” de două
// articole proprii pe aceeași întrebare — ce-este-cenzorat-asociatii-proprietari și
// cenzorat-asociatii-pas-cu-pas. Articolele se scot cu 301 spre pagina asta; aici a rămas
// doar ce e verificabil. Scoase la preluare, pentru că nu se sprijină pe lege sau pe cod:
// pragul „de la 10 apartamente”, „cenzorul trebuie să fie atestat CECCAR”, amenzile,
// duratele în ore și „răspunde patrimonial”.

// Cine poate face controlul financiar-contabil — fără condiții inventate (legea nu cere CECCAR).
const cineControleaza = [
  ["Cenzor ales dintre proprietari", "Un proprietar ales de adunarea generală, de obicei cineva cu pregătire economică sau un vecin în care ceilalți au încredere. Calitatea verificării depinde de timpul și de metoda lui."],
  ["Comisie de cenzori", "Mai multe persoane care își împart verificările. Ajută la asociațiile mari, dar cere coordonare: cine semnează raportul și cine răspunde de fiecare capitol."],
  ["Persoană fizică sau firmă contractată", "Funcția preluată prin contract, cu program de verificări, raport scris și înlocuire prevăzută dacă persoana alocată nu mai poate continua."],
]

// Ritmul de lucru pe un an — un calendar uzual, nu o cerință fixă din lege.
const calendar = [
  ["Lunar", "Lista de întreținere, chitanțele, registrul de casă, extrasele bancare și facturile lunii."],
  ["Trimestrial", "Situația cheltuielilor, restanțele, fondul de rulment și fondul de reparații, cu un raport scris către comitetul executiv."],
  ["Anual", "Situația anuală, execuția bugetului, raportul pentru adunarea generală și propunerea privind descărcarea de gestiune."],
]

// Ce face cenzorul când găsește o diferență — formulat prudent, fără sancțiuni inventate.
const nereguli = [
  "cere administratorului explicații și documentele lipsă, în scris;",
  "consemnează constatarea în raport, cu luna, suma și documentul-sursă;",
  "propune măsuri de remediere și urmărește dacă au fost aplicate;",
  "informează comitetul executiv și adunarea generală, care decid ce urmează;",
  "în situațiile grave, adunarea generală poate hotărî sesizarea autorităților competente.",
]

const faqs = [
  ["Ce verifică un cenzor la o asociație de proprietari?", "Sunt verificate documentele financiar-contabile, încasările și plățile, registrele, listele de întreținere, fondurile, soldurile și documentele justificative ale asociației."],
  ["Cât de des se face verificarea?", "Frecvența se stabilește în funcție de mandat, volumul documentelor și nevoile asociației. Verificarea poate fi periodică, lunară, trimestrială sau pentru o perioadă punctuală."],
  ["Ce documente trebuie pregătite?", "De regulă sunt necesare listele de întreținere, facturile, chitanțele, extrasele bancare, registrul de casă, ordinele de plată, contractele și situația fondurilor."],
  ["Cum este folosită inteligența artificială?", "AI-ul VoSmart asistă analiza preliminară și organizarea informațiilor. Concluziile și raportul final sunt verificate și validate de un specialist uman."],
  ["De ce depinde tariful serviciului?", "Tariful depinde de numărul de apartamente, volumul documentelor, perioada analizată, frecvența verificărilor și complexitatea situației asociației."],
  // Întrebări noi (04.12.2026), din articolele unite: ce-este-cenzorat-asociatii-proprietari, cenzorat-asociatii-pas-cu-pas.
  ["Este obligatoriu cenzorul la o asociație de proprietari?", "Legea 196/2018 prevede că asociația de proprietari trebuie să aibă asigurat controlul financiar-contabil intern, printr-un cenzor sau o comisie de cenzori. Cine ocupă funcția și pe ce durată hotărăște adunarea generală."],
  ["Cine poate fi cenzor al asociației?", "Un proprietar ales de adunarea generală, o comisie de cenzori sau o persoană fizică ori o firmă contractată pentru această funcție. Legea nu cere ca cenzorul să fie membru CECCAR; asociația poate alege totuși un profesionist cu această calitate."],
  ["Ce face cenzorul dacă găsește nereguli?", "Cere explicații și documente administratorului, consemnează constatarea în raport și propune măsuri de remediere. Comitetul executiv și adunarea generală decid ce urmează, inclusiv, în situațiile grave, sesizarea autorităților."],
  ["Care este diferența dintre cenzor și administrator?", "Administratorul ține evidențele, încasează și plătește. Cenzorul verifică ce a făcut administratorul și raportează proprietarilor. De aceea cele două roluri nu se cumulează la aceeași asociație."],
]

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": `${canonical}#service`,
      name: "Cenzorat pentru asociații de proprietari",
      serviceType: "Servicii de cenzorat și verificare financiar-contabilă",
      provider: { "@id": "https://www.vosmart.ro/#organization" },
      areaServed: { "@type": "Country", name: "România" },
      url: canonical,
      description: metadata.description,
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "VoSmart", item: "https://www.vosmart.ro/" },
        { "@type": "ListItem", position: 2, name: "Cenzorat asociații", item: canonical },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map(([name, text]) => ({
        "@type": "Question",
        name,
        acceptedAnswer: { "@type": "Answer", text },
      })),
    },
  ],
}

export default function CenzoratAsociatiiPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#050814] text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <header className="border-b border-white/10 bg-[#050814]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-6">
          <Link href="/" aria-label="VoSmart — pagina principală" className="flex items-center gap-3">
            <Image src="/logo-vosmart.png" width={42} height={42} alt="VoSmart" className="rounded-xl" />
            <span className="text-xl font-semibold">VoSmart</span>
          </Link>
          <nav aria-label="Navigație pagină" className="hidden items-center gap-7 text-sm text-slate-300 md:flex">
            <a href="#verificari" className="transition hover:text-white">Ce verificăm</a>
            <a href="#proces" className="transition hover:text-white">Proces</a>
            <a href="#intrebari" className="transition hover:text-white">Întrebări</a>
            <Link href="/#contact" className="rounded-xl bg-violet-600 px-4 py-2 font-semibold text-white transition hover:bg-violet-500">Solicită ofertă</Link>
          </nav>
          <Link href="/#contact" className="rounded-xl bg-violet-600 px-4 py-2 text-sm font-semibold md:hidden">Ofertă</Link>
        </div>
      </header>

      <section className="relative px-5 pb-24 pt-20 sm:px-6 lg:pb-32 lg:pt-28">
        <div className="pointer-events-none absolute left-1/2 top-0 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-violet-600/15 blur-[120px]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1.08fr_.92fr]">
          <div>
            <div className="mb-6 inline-flex rounded-full border border-cyan-400/25 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-300">Toată România · raportare digitală</div>
            <h1 className="max-w-4xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-7xl">
              Cenzorat asociații de proprietari, cu verificări clare
            </h1>
            <p className="mt-7 max-w-3xl text-lg leading-8 text-slate-300">
              VoSmart verifică activitatea financiar-contabilă a asociației de proprietari și transformă documentele într-un raport ușor de înțeles, cu observații, concluzii și recomandări documentate.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href="/#contact" className="inline-flex justify-center rounded-xl bg-gradient-to-r from-violet-600 to-violet-500 px-6 py-3.5 font-semibold shadow-[0_0_35px_rgba(124,58,237,.35)] transition hover:brightness-110">Discută cu un specialist</Link>
              <a href="#verificari" className="inline-flex justify-center rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 font-semibold transition hover:bg-white/10">Vezi ce verificăm</a>
            </div>
            <div className="mt-10 flex flex-wrap gap-3 text-sm text-slate-300">
              {['Rapoarte online', 'Analiză asistată de AI', 'Validare umană'].map(item => <span key={item} className="rounded-full border border-white/10 bg-white/[.04] px-4 py-2">✓ {item}</span>)}
            </div>
          </div>

          <div className="relative rounded-[2rem] border border-white/10 bg-gradient-to-br from-white/[.08] to-white/[.02] p-7 shadow-2xl sm:p-9">
            <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-cyan-400/15 blur-3xl" />
            <p className="text-sm font-semibold uppercase tracking-[.22em] text-cyan-300">Control documentat</p>
            <h2 className="mt-4 text-3xl font-bold">O imagine clară asupra situației asociației</h2>
            <p className="mt-4 leading-7 text-slate-400">Verificarea urmărește concordanța dintre documente, operațiuni, solduri și hotărârile asociației.</p>
            <div className="mt-8 space-y-4">
              {['Documente financiar-contabile organizate', 'Neconcordanțe explicate și urmărite', 'Recomandări aplicabile pentru remediere', 'Raport disponibil în platforma VoSmart'].map((item, index) => (
                <div key={item} className="flex items-center gap-4 rounded-2xl border border-white/8 bg-black/20 p-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-violet-500/15 font-semibold text-violet-300">{index + 1}</span>
                  <span className="text-slate-200">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 pb-8 sm:px-6">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 rounded-3xl border border-cyan-400/20 bg-cyan-400/[.06] p-7 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[.2em] text-cyan-300">Pentru profesioniști</p>
            <h2 className="mt-2 text-2xl font-bold">Ești firmă de cenzorat sau cenzor independent?</h2>
            <p className="mt-2 text-slate-400">Descoperă aplicația VoSmart pentru analiză asistată de AI, dosare digitale și rapoarte validate profesional.</p>
          </div>
          <Link href="/platforma-ai-cenzorat" className="shrink-0 rounded-xl border border-cyan-300/30 px-5 py-3 text-center font-semibold text-cyan-200 transition hover:bg-cyan-300/10">
            Vezi platforma AI →
          </Link>
        </div>
      </section>

      <section id="verificari" className="border-y border-white/8 bg-white/[.025] px-5 py-24 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-semibold uppercase tracking-[.22em] text-violet-300">Aria verificării</p>
          <h2 className="mt-4 max-w-3xl text-3xl font-bold sm:text-5xl">Ce verificăm în cadrul serviciului de cenzorat</h2>
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {checks.map(([title, text], index) => (
              <article key={title} className="rounded-3xl border border-white/8 bg-[#090d1c] p-7 transition hover:-translate-y-1 hover:border-violet-400/25">
                <span className="text-sm font-semibold text-cyan-300">0{index + 1}</span>
                <h3 className="mt-4 text-xl font-semibold">{title}</h3>
                <p className="mt-3 leading-7 text-slate-400">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="proces" className="px-5 py-24 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[.22em] text-cyan-300">Proces transparent</p>
              <h2 className="mt-4 text-3xl font-bold sm:text-5xl">De la documente la un raport util</h2>
              <p className="mt-6 leading-8 text-slate-400">Fiecare etapă păstrează trasabilitatea verificării și reduce schimburile neclare de informații.</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {steps.map(([number, title, text]) => (
                <div key={number} className="rounded-3xl border border-white/10 bg-gradient-to-br from-violet-500/[.08] to-transparent p-6">
                  <span className="text-sm font-bold text-violet-300">{number}</span>
                  <h3 className="mt-4 text-xl font-semibold">{title}</h3>
                  <p className="mt-3 leading-7 text-slate-400">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Secțiuni adăugate pe 04.12.2026, din articolele unite în pagină (scoase cu 301):
          ce-este-cenzorat-asociatii-proprietari și cenzorat-asociatii-pas-cu-pas.
          De ce: cele două articole concurau pagina pe aceeași căutare. */}
      <section id="ce-este" className="border-y border-white/8 bg-white/[.025] px-5 py-24 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-semibold uppercase tracking-[.22em] text-violet-300">Pe scurt</p>
          <h2 className="mt-4 max-w-3xl text-3xl font-bold sm:text-5xl">Ce înseamnă cenzoratul asociațiilor de proprietari</h2>
          <div className="mt-8 grid gap-8 leading-8 text-slate-300 lg:grid-cols-2">
            <div className="space-y-4">
              <p>
                Cenzoratul este controlul financiar-contabil intern al asociației. Legea 196/2018 prevede că fiecare asociație de proprietari trebuie să aibă asigurat acest control, printr-un cenzor sau printr-o comisie de cenzori. Practic, cenzorul răspunde la o întrebare simplă pentru toți proprietarii: banii strânși prin lista de întreținere au ajuns acolo unde spun documentele?
              </p>
              <p>
                Cenzorul nu administrează și nu plătește nimic. Administratorul ține evidențele, încasează cotele și achită facturile; cenzorul verifică ulterior aceste operațiuni și raportează comitetului executiv și adunării generale. Tocmai separarea rolurilor dă valoare verificării: cine controlează nu își verifică propria muncă.
              </p>
            </div>
            <div className="space-y-4">
              <p>
                Fără un control făcut regulat, greșelile mici se adună: o factură trecută de două ori în listă, un fond folosit fără hotărâre, penalități calculate peste ce s-a aprobat. Proprietarii le observă târziu, de obicei la o diferență de sold pe care nimeni nu o mai poate explica, iar atunci conflictul cu administratorul e deja deschis.
              </p>
              <p>
                Asociațiile care vor un mandat prin contract, nu prin voluntariat, pot apela la o{" "}
                <Link href="/firma-de-cenzorat" className="text-cyan-300 underline underline-offset-4 hover:text-cyan-200">firmă de cenzorat</Link>. Pachetele și prețurile pe apartament sunt pe pagina de{" "}
                <a href="https://www.vosmart.ro/" className="text-cyan-300 underline underline-offset-4 hover:text-cyan-200">servicii de cenzorat</a>.
              </p>
            </div>
          </div>

          <h3 className="mt-14 text-2xl font-semibold">Cine poate asigura controlul</h3>
          <p className="mt-4 max-w-3xl leading-8 text-slate-400">
            Adunarea generală alege varianta. Legea nu cere ca cenzorul să fie membru CECCAR; dacă asociația vrea totuși un profesionist cu această calitate, există varianta de{" "}
            <Link href="/cenzorat-ceccar" className="text-cyan-300 underline underline-offset-4 hover:text-cyan-200">cenzorat CECCAR</Link>: VoSmart are colaborator, pe bază de contract, un expert contabil membru CECCAR.
          </p>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {cineControleaza.map(([title, text]) => (
              <article key={title} className="rounded-3xl border border-white/8 bg-[#090d1c] p-7">
                <h4 className="text-lg font-semibold">{title}</h4>
                <p className="mt-3 leading-7 text-slate-400">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="pas-cu-pas" className="px-5 py-24 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-semibold uppercase tracking-[.22em] text-cyan-300">Pas cu pas</p>
          <h2 className="mt-4 max-w-3xl text-3xl font-bold sm:text-5xl">Cum decurge un an de cenzorat la o asociație</h2>
          <p className="mt-6 max-w-3xl leading-8 text-slate-400">
            Cenzoratul nu e o verificare făcută o dată pe an, chiar înainte de adunarea generală. Funcționează ca o urmărire continuă, cu trei repere. Ritmul exact se stabilește prin hotărâre sau prin contract; mai jos e cel folosit des.
          </p>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {calendar.map(([cand, ce]) => (
              <div key={cand} className="rounded-3xl border border-white/10 bg-gradient-to-br from-cyan-500/[.08] to-transparent p-6">
                <span className="text-sm font-bold uppercase tracking-[.18em] text-cyan-300">{cand}</span>
                <p className="mt-3 leading-7 text-slate-300">{ce}</p>
              </div>
            ))}
          </div>

          <div className="mt-14 grid gap-10 leading-8 text-slate-300 lg:grid-cols-2">
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold text-white">1. Lista de întreținere, în fiecare lună</h3>
                <p className="mt-2">
                  Cenzorul verifică dacă fiecare cheltuială din listă are o factură sau un contract în spate, dacă s-a aplicat criteriul de repartizare aprobat și dacă sumele încasate se regăsesc în casă și în bancă. Aici apar cel mai des duplicările de facturi și alocările greșite, descrise în articolul despre{" "}
                  <Link href="/blog/greseli-frecvente-cenzorat-asociatii" className="text-cyan-300 underline underline-offset-4 hover:text-cyan-200">greșelile frecvente în cenzoratul asociațiilor</Link>.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-white">2. Documentele financiare</h3>
                <p className="mt-2">
                  Registrul de casă, extrasele de cont, facturile furnizorilor, contractele și actele adiționale, statele de plată, situația restanțelor. Lista completă și ce se urmărește la fiecare este în ghidul despre{" "}
                  <Link href="/blog/documente-verificate-de-cenzor" className="text-cyan-300 underline underline-offset-4 hover:text-cyan-200">documentele verificate de cenzor</Link>.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-white">3. Raportul periodic</h3>
                <p className="mt-2">
                  Constatările se scriu: ce s-a verificat, ce s-a găsit, situația soldurilor și a restanțelor, recomandările. Structura pe capitole o găsești în{" "}
                  <Link href="/blog/raportul-de-cenzor-model-complet-2026" className="text-cyan-300 underline underline-offset-4 hover:text-cyan-200">modelul de raport de cenzor</Link>.
                </p>
              </div>
            </div>
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold text-white">4. Fondurile asociației</h3>
                <p className="mt-2">
                  Fondul de rulment și fondul de reparații se urmăresc separat de cheltuielile curente: suma strânsă trebuie să corespundă hotărârii, iar fiecare folosire trebuie justificată și, la rulment, reconstituită. Metoda e detaliată în articolul despre{" "}
                  <Link href="/blog/fondul-de-rulment-verificare-cenzor" className="text-cyan-300 underline underline-offset-4 hover:text-cyan-200">verificarea fondului de rulment</Link>.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-white">5. Adunarea generală</h3>
                <p className="mt-2">
                  Cenzorul prezintă raportul anual, răspunde la întrebările proprietarilor despre gestiune și își spune punctul de vedere asupra descărcării de gestiune și a bugetului propus. Decizia rămâne a proprietarilor; rolul lui e detaliat în articolul despre{" "}
                  <Link href="/blog/adunarea-generala-si-rolul-cenzorului" className="text-cyan-300 underline underline-offset-4 hover:text-cyan-200">adunarea generală și rolul cenzorului</Link>.
                </p>
              </div>
              <div className="rounded-3xl border border-violet-400/20 bg-violet-400/[.06] p-6">
                <h3 className="text-xl font-semibold text-white">Când cenzorul găsește o problemă</h3>
                <ul className="mt-3 list-disc space-y-1 pl-5 text-slate-300">
                  {nereguli.map(item => <li key={item}>{item}</li>)}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 pb-24 sm:px-6">
        <div className="mx-auto grid max-w-7xl gap-8 rounded-[2rem] border border-cyan-400/15 bg-gradient-to-br from-cyan-400/[.08] via-violet-500/[.05] to-transparent p-8 md:grid-cols-2 md:p-12">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[.22em] text-cyan-300">AI + expert uman</p>
            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">Tehnologia accelerează analiza. Specialistul validează concluziile.</h2>
          </div>
          <div className="space-y-5 leading-8 text-slate-300">
            <p>VoSmart folosește inteligența artificială pentru organizarea informațiilor, identificarea preliminară a neconcordanțelor și pregătirea analizei.</p>
            <p>AI-ul nu înlocuiește responsabilitatea profesională: raportul final este verificat și validat înainte de publicare.</p>
          </div>
        </div>
      </section>

      <section id="intrebari" className="border-t border-white/8 px-5 py-24 sm:px-6">
        <div className="mx-auto max-w-4xl">
          <p className="text-center text-sm font-semibold uppercase tracking-[.22em] text-violet-300">Întrebări frecvente</p>
          <h2 className="mt-4 text-center text-3xl font-bold sm:text-5xl">Informații înainte de colaborare</h2>
          <div className="mt-12 divide-y divide-white/10 border-y border-white/10">
            {faqs.map(([question, answer]) => (
              <details key={question} className="group py-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 text-lg font-semibold">
                  {question}<span className="text-2xl font-light text-violet-300 transition group-open:rotate-45">+</span>
                </summary>
                <p className="max-w-3xl pt-4 leading-7 text-slate-400">{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 pb-24 sm:px-6">
        <div className="mx-auto max-w-7xl rounded-[2rem] bg-gradient-to-r from-violet-600 to-indigo-600 p-8 text-center shadow-[0_0_80px_rgba(124,58,237,.2)] md:p-14">
          <h2 className="text-3xl font-bold sm:text-5xl">Ai nevoie de cenzorat pentru asociația ta?</h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-violet-100">Spune-ne numărul de apartamente și perioada pe care dorești să o verificăm. Îți răspundem cu pașii necesari și o ofertă adaptată.</p>
          <Link href="/#contact" className="mt-8 inline-flex rounded-xl bg-white px-7 py-3.5 font-semibold text-violet-800 transition hover:bg-violet-50">Solicită o ofertă</Link>
        </div>
      </section>

      <footer className="border-t border-white/10 px-5 py-10 text-sm text-slate-400 sm:px-6">
        <Ecosistem className="mx-auto mb-6 max-w-7xl" />
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-5 sm:flex-row">
          <p>© 2026 VoSmart · Cenzorat modern pentru asociații de proprietari.</p>
          <div className="flex flex-wrap gap-5">
            <Link href="/cenzorat-ceccar" className="hover:text-white">Cenzorat CECCAR</Link>
            <Link href="/blog" className="hover:text-white">Ghiduri</Link>
            <Link href="/help" className="hover:text-white">Ajutor</Link>
            <a href="mailto:office@vosmart.ro" className="hover:text-white">office@vosmart.ro</a>
          </div>
        </div>
      </footer>
    </main>
  )
}
