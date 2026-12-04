// Pagina-țintă „firmă de cenzorat” — VoSmart. Poartă singură cuvântul în titlu și H1 (regula
// paginilor-țintă din CLAUDE.md). Pe 04.12.2026 a preluat ghidurile de blog care o canibalizau
// (cum-alegi-firma-de-cenzorat, ce-includ-serviciile-de-cenzorat,
// intrebari-prima-discutie-cu-o-firma-de-cenzorat, firma-de-cenzorat-vs-cenzor-individual),
// care se scot cu 301 spre aici. Prețurile vin din lib/preturi.ts, citatele de lege sunt aceleași
// ca pe /cenzorat-ceccar (Legea 196/2018, art. 46, 60, 61).
import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Ecosistem } from "@/app/components/Ecosistem";
import { PACHETE_ASOCIATIE, scrieLei } from "@/lib/preturi";

const canonical = "https://www.vosmart.ro/firma-de-cenzorat"

export const metadata: Metadata = {
  title: "Firmă de cenzorat pentru asociații de proprietari",
  description:
    "Firmă de cenzorat pentru asociații de proprietari: verificare financiar-contabilă și rapoarte de cenzor conforme Legii 196/2018, cu analiză asistată de AI.",
  keywords: [
    "firma de cenzorat",
    "firma cenzorat bucuresti",
    "firma de cenzorat asociatii de proprietari",
    "cenzor persoana juridica",
    "contract cenzorat asociatie",
  ],
  alternates: { canonical },
  openGraph: {
    type: "website",
    locale: "ro_RO",
    url: canonical,
    title: "Firmă de cenzorat pentru asociații de proprietari | VoSmart",
    description:
      "Cenzorat asigurat de o firmă, nu de o singură persoană: continuitate, responsabilitate contractuală și rapoarte online.",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "VoSmart — firmă de cenzorat" }],
  },
}

const advantages = [
  ["Continuitate garantată", "O firmă nu pleacă în concediu și nu dispare la mijlocul mandatului. Verificarea continuă chiar dacă persoana alocată se schimbă."],
  ["Responsabilitate contractuală", "Relația este reglementată printr-un contract de prestări servicii, cu obligații, termene și livrabile asumate în scris."],
  ["Competențe combinate", "Dosarul este acoperit de mai mulți specialiști: partea contabilă, partea juridică și partea de raportare."],
  ["Capacitate pentru volume mari", "Asociațiile cu multe apartamente sau cu mai multe scări generează un volum de documente greu de acoperit de o singură persoană."],
  ["Instrumente digitale proprii", "Documentele, verificările și rapoartele stau într-o platformă, nu într-un dosar fizic sau într-un schimb de e-mailuri."],
  ["Independență față de administrator", "Firma de cenzorat nu are legături operaționale cu administratorul verificat, ceea ce protejează obiectivitatea controlului."],
]

const deliverables = [
  ["Raport de cenzor", "Documentul principal al mandatului: constatări, neconcordanțe, concluzii și recomandări, pregătit pentru adunarea generală."],
  ["Verificări periodice", "Controale pe parcursul anului, nu doar o singură verificare înainte de adunarea generală."],
  ["Situația fondurilor", "Fondul de rulment, fondul de reparații și celelalte fonduri aprobate, urmărite separat și reconciliate cu soldurile."],
  ["Analiza listelor de întreținere", "Modul de repartizare a cheltuielilor pe apartamente, încasările, restanțele și penalitățile aplicate."],
  ["Documentarea neconcordanțelor", "Fiecare diferență identificată este descrisă, cu documentul-sursă și cu recomandarea de remediere."],
  ["Acces online la documente", "Proprietarii și administratorul văd rapoartele în platformă, fără cereri repetate pe e-mail."],
]

const criteria = [
  // Formularea urmează art. 60 alin. (2) din Legea 196/2018, citat pe /cenzorat-ceccar (corectat 04.12.2026).
  ["01", "Verifică obiectul de activitate", "Legea cere cenzorului persoană juridică domeniul de activitate contabilitate, audit financiar sau consultanță fiscală (art. 60 alin. 2). În plus, întreabă cine sunt persoanele calificate care execută efectiv verificarea."],
  ["02", "Cere modelul de raport", "Un raport bun este citibil de un proprietar fără studii economice. Cere un exemplu înainte de semnare."],
  ["03", "Clarifică frecvența", "Stabilește din contract dacă verificarea este lunară, trimestrială sau anuală și ce se întâmplă la controale suplimentare."],
  ["04", "Confirmă independența", "Firma de cenzorat nu trebuie să presteze și administrarea aceleiași asociații — sunt roluri care se verifică reciproc."],
]

// ─── Conținut preluat pe 04.12.2026 din ghidurile de blog scoase cu 301 ───────────────────────
// De ce: articolele pe aceeași întrebare îngropau pagina (locul ~74 la „firmă de cenzorat” în
// Search Console, 04.09–02.12.2026). Am păstrat doar ce se sprijină pe repo: prețuri din
// lib/preturi.ts, termenii ofertei din app/components/OfertaPDF.tsx, legea ca pe /cenzorat-ceccar.
// Am lăsat deoparte intervalele de preț „de piață” și pragurile de apartamente din articole —
// nu au sursă.

// Pașii de alegere — din cum-alegi-firma-de-cenzorat.
const pasiAlegere = [
  ["Verifică forma juridică și referințele", "Caută firma în registrul comerțului: trebuie să fie activă și să aibă domeniul de activitate cerut de lege. Cere numele câtorva asociații pentru care lucrează și întreabă-le direct cum arată colaborarea."],
  ["Evaluează metodologia", "O firmă serioasă îți spune exact ce verifică în listele de întreținere, cum tratează o neregulă găsită și în cât timp anunță comitetul executiv. Un răspuns de tipul „verificăm tot” nu e o metodologie."],
  ["Cere un raport-model anonimizat", "Raportul e produsul pe care îl plătește asociația. Dacă firma nu poate arăta structura unui raport, fără date reale, nu ai ce compara."],
  ["Citește contractul înainte de vot", "Livrabilele, termenele și condițiile de reziliere trebuie să fie scrise, nu promise la telefon. Lista clauzelor de urmărit este mai jos."],
  ["Compară prețul pe aceeași unitate", "Cere prețul pe apartament pe lună și totalul pentru asociația ta, plus tot ce se taxează separat. Un preț mic fără livrabile clare nu e o economie."],
]

// Clauzele pe care le cauți în contract — din cum-alegi-firma-de-cenzorat.
const clauzeContract = [
  "frecvența verificărilor: lunar, trimestrial sau înainte de adunarea generală;",
  "lista documentelor verificate, nu o formulă generică;",
  "conținutul raportului și cui i se prezintă;",
  "prezentarea raportului în adunarea generală;",
  "termenul de predare a raportului după verificare;",
  "cum și în cât timp este anunțat comitetul executiv când apare o neregulă;",
  "prețul, modul de plată și ce se facturează separat;",
  "durata contractului și condițiile de reziliere.",
]

// Semnalele care arată o ofertă slabă — din cum-alegi-firma-de-cenzorat.
const semnaleAlarma = [
  "nu poate prezenta un model de raport;",
  "nu are experiență cu asociații de proprietari, ci doar cu firme comerciale;",
  "refuză să spună concret ce verifică;",
  "oferă cenzoratul „la pachet” cu administrarea aceleiași asociații;",
  "nu își asumă prezentarea raportului în fața proprietarilor.",
]

// Ce include serviciul — din ce-includ-serviciile-de-cenzorat; atribuțiile legale din art. 61.
const componenteServiciu = [
  ["Documentele financiar-contabile", "Registrele, extrasele de cont și documentele justificative: facturi, chitanțe, contracte. Se urmărește ca fiecare cheltuială să aibă document și ca registrele să se potrivească cu banca."],
  ["Listele de întreținere", "Corectitudinea calculelor și respectarea criteriilor de repartizare stabilite de lege și de adunarea generală, apartament cu apartament."],
  ["Fondurile asociației", "Fondul de rulment, fondul de reparații și celelalte fonduri aprobate: sumele colectate, destinația lor și concordanța cu hotărârile adunării generale."],
  ["Execuția bugetului și casieria", "Legea cere cenzorului să verifice lunar execuția bugetului și să facă controale inopinate de casierie (art. 61)."],
  ["Raportul de cenzor", "Concluziile verificărilor, neregulile găsite și recomandările pentru comitetul executiv și administrator, scrise pentru proprietari, nu pentru contabili."],
  ["Prezentarea în adunarea generală", "Raportul anual se prezintă adunării generale (art. 61), iar cenzorul răspunde la întrebările proprietarilor despre situația financiară."],
]

// Cine face ce — din tabelul articolului ce-includ-serviciile-de-cenzorat.
const cenzorVsAdministrator = [
  ["Întocmește listele de întreținere", "Nu", "Da"],
  ["Verifică listele de întreținere", "Da", "Nu"],
  ["Gestionează contul bancar și plățile", "Nu", "Da"],
  ["Verifică documentele contabile și soldurile", "Da", "Nu"],
  ["Lucrează cu furnizorii", "Nu", "Da"],
  ["Prezintă raportul de cenzor în adunarea generală", "Da", "Nu"],
]

// Cele 15 întrebări de la prima discuție — din intrebari-prima-discutie-cu-o-firma-de-cenzorat.
const intrebariDiscutie: [string, [string, string][]][] = [
  ["Cine face verificarea", [
    ["Cine verifică efectiv documentele și în ce calitate?", "Cere un nume sau măcar o funcție. Când analiza e asistată de AI, concluziile trebuie validate și asumate de un specialist."],
    ["Ce calificare are echipa față de ce cere legea?", "Pentru firmă, legea cere domeniul contabilitate, audit financiar sau consultanță fiscală. Un expert contabil CECCAR e un plus, nu o condiție."],
    ["Sunteți independenți față de administrator și de furnizori?", "Cenzorul verifică administratorul, deci nu poate depinde comercial de el."],
  ]],
  ["Ce primește asociația", [
    ["Ce documente verificați și ce rămâne în afara verificării?", "Casa, banca, listele, fondurile, facturile, bugetul: cere lista scrisă."],
    ["Ce rapoarte primim, cât de des și în ce termen?", "Un serviciu de cenzorat se măsoară în rapoarte scrise, nu în vizite."],
    ["Putem vedea un raport-model anonimizat?", "Structura, fără date reale, e suficientă ca să judeci."],
    ["Cine prezintă raportul în adunarea generală?", "Întreabă dacă prezentarea e inclusă și în ce formă."],
  ]],
  ["Costuri", [
    ["Cât costă, în lei, pentru asociația noastră?", "Pe apartament pe lună și totalul pentru numărul vostru de apartamente."],
    ["Ce se taxează separat?", "Deplasări, adunări suplimentare, verificarea perioadelor anterioare, rapoarte speciale."],
    ["Ce se întâmplă dacă volumul documentelor crește?", "Prețul trebuie să rămână previzibil."],
  ]],
  ["Contract și date", [
    ["Putem citi contractul înainte de vot?", "Nu semna un contract pe care nu l-a văzut nimeni din comitet."],
    ["Unde sunt păstrate documentele asociației și cine are acces?", "Și ce se întâmplă cu ele la încheierea contractului."],
    ["Cum renunțăm dacă nu suntem mulțumiți?", "Preavizul și eventualele penalități trebuie să fie scrise."],
  ]],
  ["Începutul colaborării", [
    ["Ce ne cereți în prima lună?", "O firmă organizată are o listă clară de documente inițiale."],
    ["Cine semnează raportul și cine răspunde pentru el?", "Cere un nume de persoană sau de entitate, nu „echipa”."],
  ]],
]

// Firmă vs persoană fizică — din firma-de-cenzorat-vs-cenzor-individual; condițiile legale din art. 46 și 60.
const firmaVsPersoana = [
  ["Condiția legală", "Domeniul de activitate contabilitate, audit financiar sau consultanță fiscală (art. 60 alin. 2).", "Cel puțin studii medii economice sau studii juridice (art. 60 alin. 1); din afara asociației, studii superioare economice sau juridice (art. 46 alin. 2)."],
  ["Forma relației", "Angajată de comitetul executiv cu mandatul adunării generale, prin contract de prestări servicii cu livrabile și termene scrise.", "Ales de adunarea generală; dacă e din afara asociației, angajat de comitetul executiv cu mandatul adunării generale (art. 46 alin. 2)."],
  ["Continuitate", "Dosarul rămâne acoperit dacă persoana alocată se schimbă.", "Depinde de disponibilitatea unei singure persoane."],
  ["Obiectivitate", "Nu are legături cu vecinii sau cu administratorul.", "Un vecin poate fi pus în situații delicate față de administrator sau de alți proprietari."],
  ["Cunoașterea blocului", "Se construiește din documente și din istoricul asociației.", "Mare, dacă locuiește în bloc."],
  ["Cost", "Tarif contractual, cunoscut dinainte.", "Se stabilește cu asociația."],
]

const faqs = [
  ["Poate o firmă să fie cenzor la o asociație de proprietari?", "Da. Legea 196/2018 permite ca funcția de cenzor să fie îndeplinită de o persoană fizică sau de o persoană juridică specializată, cu calificare în domeniul financiar-contabil. Asociația încheie în acest caz un contract de prestări servicii cu firma de cenzorat."],
  ["Ce avantaje are o firmă de cenzorat față de un cenzor individual?", "Continuitatea mandatului, responsabilitatea contractuală, capacitatea de a acoperi volume mari de documente și accesul la instrumente digitale de verificare. Un cenzor individual rămâne o opțiune validă pentru asociațiile mici."],
  ["Cum se alege firma de cenzorat?", "Firma este propusă și aprobată de adunarea generală a proprietarilor, iar decizia se consemnează în hotărâre. Ulterior se semnează contractul de prestări servicii care stabilește durata mandatului, frecvența verificărilor și livrabilele."],
  ["Firma de cenzorat se ocupă și de administrarea asociației?", "Nu. Cenzoratul și administrarea sunt roluri distincte și incompatibile în aceeași asociație: cenzorul verifică activitatea administratorului. VoSmart prestează exclusiv cenzorat."],
  // Prețurile din lib/preturi.ts — aceeași sursă ca pagina principală și plata cu cardul (04.12.2026:
  // înainte răspunsul spunea doar „după ce cunoaștem dimensiunea asociației”, deși tarifele sunt publice).
  ["Cât costă serviciile unei firme de cenzorat?", `Tariful depinde de numărul de apartamente, de volumul documentelor și de frecvența verificărilor, deci compară ofertele pe aceeași unitate: lei pe apartament pe lună. La VoSmart tarifele sunt publice: ${scrieLei(PACHETE_ASOCIATIE.smart.leiPeApartament)} lei pe apartament pe lună în pachetul ${PACHETE_ASOCIATIE.smart.nume} și ${scrieLei(PACHETE_ASOCIATIE.premium.leiPeApartament)} lei pe apartament pe lună în pachetul ${PACHETE_ASOCIATIE.premium.nume}.`],
  ["În ce zone lucrează VoSmart?", "VoSmart lucrează cu asociații de proprietari din toată România. Sediul este în București; comunicarea și verificarea se fac electronic, pe baza documentelor încărcate în platformă, iar raportul ajunge online."],
  // Întrebări adăugate pe 04.12.2026, din articolele preluate (vezi comentariul de mai sus).
  ["Ce întrebări pun unei firme de cenzorat la prima discuție?", "Începe cu două: cine face concret verificarea și ce rapoarte scrise primește asociația, cât de des. Apoi întreabă de independența față de administrator, de prețul în lei pentru numărul vostru de apartamente, de ce se taxează separat, de contract și de modul în care sunt păstrate documentele. Pune aceleași întrebări tuturor firmelor și notează răspunsurile."],
  ["Ce trebuie să scrie în contractul cu o firmă de cenzorat?", "Frecvența verificărilor, lista documentelor verificate, conținutul și termenul raportului, prezentarea lui în adunarea generală, modul în care e anunțat comitetul executiv când apare o neregulă, prețul și ce se facturează separat, durata și condițiile de reziliere. Un contract care spune doar „servicii de cenzorat” e un semnal de alarmă."],
  ["Ce condiții trebuie să îndeplinească o firmă ca să fie cenzor?", "Legea 196/2018 cere cenzorului persoană juridică domeniul de activitate contabilitate, audit financiar sau consultanță fiscală (art. 60 alin. 2). Firma din afara asociației este angajată de comitetul executiv, cu mandatul adunării generale (art. 46 alin. 2)."],
  ["Cum verific dacă o firmă de cenzorat lucrează bine?", "Cere un raport-model anonimizat, vorbește cu alte asociații din portofoliul firmei și urmărește dacă rapoartele indică documentele-sursă pentru fiecare constatare. Un raport pe care proprietarii nu îl pot citi sau verifica nu își face treaba, oricât de lung ar fi."],
]

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": `${canonical}#service`,
      name: "Servicii de cenzorat prestate de firmă specializată",
      serviceType: "Cenzorat asociații de proprietari",
      provider: { "@id": "https://www.vosmart.ro/#organization" },
      areaServed: { "@type": "Country", name: "România" },
      audience: { "@type": "Audience", audienceType: "Asociații de proprietari" },
      url: canonical,
      description: metadata.description,
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "VoSmart", item: "https://www.vosmart.ro/" },
        { "@type": "ListItem", position: 2, name: "Firmă de cenzorat", item: canonical },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${canonical}#faq`,
      mainEntity: faqs.map(([name, text]) => ({
        "@type": "Question",
        name,
        acceptedAnswer: { "@type": "Answer", text },
      })),
    },
  ],
}

export default function FirmaDeCenzoratPage() {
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
            <a href="#avantaje" className="transition hover:text-white">Avantaje</a>
            <a href="#livrabile" className="transition hover:text-white">Ce livrăm</a>
            <a href="#alegere" className="transition hover:text-white">Cum alegi</a>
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
            <div className="mb-6 inline-flex rounded-full border border-violet-400/25 bg-violet-400/10 px-4 py-2 text-sm text-violet-200">Primul cenzorat cu AI · toată România</div>
            <h1 className="max-w-4xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-7xl">
              Firmă de cenzorat pentru asociații de proprietari
            </h1>
            <p className="mt-7 max-w-3xl text-lg leading-8 text-slate-300">
              VoSmart este o firmă de cenzorat care preia integral funcția de control financiar-contabil a asociației: verifică documentele, urmărește fondurile, analizează listele de întreținere și emite raportul de cenzor cerut de Legea 196/2018.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href="/#contact" className="inline-flex justify-center rounded-xl bg-gradient-to-r from-violet-600 to-violet-500 px-6 py-3.5 font-semibold shadow-[0_0_35px_rgba(124,58,237,.35)] transition hover:brightness-110">Solicită o ofertă</Link>
              <a href="#avantaje" className="inline-flex justify-center rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 font-semibold transition hover:bg-white/10">De ce o firmă, nu o persoană</a>
            </div>
            <div className="mt-10 flex flex-wrap gap-3 text-sm text-slate-300">
              {['Contract de prestări servicii', 'Rapoarte online', 'Validare umană a concluziilor'].map(item => <span key={item} className="rounded-full border border-white/10 bg-white/[.04] px-4 py-2">✓ {item}</span>)}
            </div>
          </div>

          <div className="relative rounded-[2rem] border border-white/10 bg-gradient-to-br from-white/[.08] to-white/[.02] p-7 shadow-2xl sm:p-9">
            <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-violet-400/15 blur-3xl" />
            <p className="text-sm font-semibold uppercase tracking-[.22em] text-violet-300">Mandat acoperit integral</p>
            <h2 className="mt-4 text-3xl font-bold">Cenzoratul nu depinde de disponibilitatea unei singure persoane</h2>
            <p className="mt-4 leading-7 text-slate-400">
              Cea mai frecventă problemă a asociațiilor nu este lipsa unui cenzor, ci un cenzor care nu mai are timp. Un contract cu o firmă mută obligația de la o persoană la o organizație.
            </p>
            <div className="mt-8 space-y-4">
              {['Mandat acoperit pe toată durata contractului', 'Verificări periodice, nu doar înainte de adunare', 'Raport scris, cu documente-sursă indicate', 'Arhivă digitală accesibilă proprietarilor'].map((item, index) => (
                <div key={item} className="flex items-center gap-4 rounded-2xl border border-white/8 bg-black/20 p-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-violet-500/15 font-semibold text-violet-300">{index + 1}</span>
                  <span className="text-slate-200">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 pb-16 sm:px-6">
        <div className="mx-auto max-w-7xl rounded-3xl border border-white/10 bg-white/[.03] p-8 md:p-10">
          <h2 className="text-2xl font-bold sm:text-3xl">Ce înseamnă, legal, o firmă de cenzorat</h2>
          <div className="mt-6 grid gap-6 leading-8 text-slate-300 md:grid-cols-2">
            <div className="space-y-4">
              <p>
                Legea 196/2018 privind înființarea, organizarea și funcționarea asociațiilor de proprietari prevede că activitatea de control financiar-contabil intern este asigurată de un cenzor sau de o comisie de cenzori. Funcția poate fi îndeplinită atât de o persoană fizică cu studii economice, cât și de o persoană juridică specializată.
              </p>
              <p>
                Când asociația alege varianta persoanei juridice, raportul dintre părți se stabilește printr-un contract de prestări servicii, iar firma răspunde contractual pentru livrabilele asumate. Alegerea se aprobă în adunarea generală și se consemnează în hotărâre, la fel ca în cazul unui cenzor individual.
              </p>
            </div>
            <div className="space-y-4">
              <p>
                Diferența practică apare în execuție. Un cenzor individual acoperă singur întregul mandat; o firmă distribuie dosarul între specialiști, aplică o procedură repetabilă de verificare și păstrează trasabilitatea fiecărei constatări. {/* 04.12.2026: linkul spre articolul firma-de-cenzorat-vs-cenzor-individual (scos cu 301) a devenit ancoră spre comparația de pe pagină. */}
                Comparația pe criterii este mai jos, la{" "}
                <a href="#firma-sau-persoana" className="text-violet-300 underline underline-offset-4 hover:text-violet-200">firmă de cenzorat sau cenzor persoană fizică</a>.
              </p>
              <p>
                Indiferent de formă, obligațiile rămân aceleași: verificarea gestiunii, urmărirea fondurilor, controlul listelor de întreținere și prezentarea raportului în fața proprietarilor. Vezi lista completă în{" "}
                <Link href="/blog/documente-verificate-de-cenzor" className="text-violet-300 underline underline-offset-4 hover:text-violet-200">ce documente verifică cenzorul</Link>.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="avantaje" className="border-y border-white/8 bg-white/[.025] px-5 py-24 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-semibold uppercase tracking-[.22em] text-violet-300">De ce o firmă</p>
          <h2 className="mt-4 max-w-3xl text-3xl font-bold sm:text-5xl">Ce câștigă asociația dintr-un contract cu o firmă de cenzorat</h2>
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {advantages.map(([title, text], index) => (
              <article key={title} className="rounded-3xl border border-white/8 bg-[#090d1c] p-7 transition hover:-translate-y-1 hover:border-violet-400/25">
                <span className="text-sm font-semibold text-violet-300">0{index + 1}</span>
                <h3 className="mt-4 text-xl font-semibold">{title}</h3>
                <p className="mt-3 leading-7 text-slate-400">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="livrabile" className="px-5 py-24 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-semibold uppercase tracking-[.22em] text-cyan-300">Livrabile</p>
          <h2 className="mt-4 max-w-3xl text-3xl font-bold sm:text-5xl">Ce primește concret asociația</h2>
          <p className="mt-6 max-w-3xl leading-8 text-slate-400">
            Un contract de cenzorat nu se măsoară în ore de verificare, ci în documente pe care proprietarii le pot citi și folosi. Structura raportului este descrisă pe larg în{" "}
            <Link href="/blog/raportul-de-cenzor-model-complet-2026" className="text-cyan-300 underline underline-offset-4 hover:text-cyan-200">modelul complet de raport de cenzor</Link>.
          </p>
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {deliverables.map(([title, text], index) => (
              <article key={title} className="rounded-3xl border border-white/8 bg-[#090d1c] p-7 transition hover:-translate-y-1 hover:border-cyan-400/25">
                <span className="text-sm font-semibold text-cyan-300">0{index + 1}</span>
                <h3 className="mt-4 text-xl font-semibold">{title}</h3>
                <p className="mt-3 leading-7 text-slate-400">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="alegere" className="border-y border-white/8 bg-white/[.025] px-5 py-24 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[.22em] text-violet-300">Criterii de selecție</p>
              <h2 className="mt-4 text-3xl font-bold sm:text-5xl">Cum alegi firma de cenzorat potrivită</h2>
              <p className="mt-6 leading-8 text-slate-400">
                {/* 04.12.2026: ghidul cum-alegi-firma-de-cenzorat a fost preluat în secțiunea de dedesubt (articolul se scoate cu 301). */}
                Patru verificări care separă un furnizor serios de o ofertă ieftină fără livrabile. Pașii compleți, contractul și semnalele de alarmă sunt chiar mai jos; ca să notezi ofertele una lângă alta, folosește{" "}
                <Link href="/blog/grila-de-punctaj-oferte-firma-de-cenzorat-model" className="text-violet-300 underline underline-offset-4 hover:text-violet-200">grila de punctaj pentru ofertele de cenzorat</Link>.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {criteria.map(([number, title, text]) => (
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

      {/* ─── Cum alegi, pas cu pas (04.12.2026) ───
          Preluat din cum-alegi-firma-de-cenzorat, scos cu 301 pentru că îngropa pagina-țintă.
          Prețurile din lib/preturi.ts, termenii ofertei din app/components/OfertaPDF.tsx.
          Lăsat deoparte: tabelul „intervale orientative de preț” din articol (fără sursă). */}
      <section id="pasi-alegere" className="px-5 py-24 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-semibold uppercase tracking-[.22em] text-violet-300">Ghid de alegere</p>
          <h2 className="mt-4 max-w-4xl text-3xl font-bold sm:text-5xl">Cum alegi firma de cenzorat, pas cu pas</h2>
          <p className="mt-6 max-w-3xl leading-8 text-slate-400">
            Mulți președinți de asociație aleg cenzorul după un singur criteriu: prețul. Dar asociația nu cumpără ore de verificare, ci un raport pe care proprietarii îl pot citi și folosi. Alegerea se face după competența demonstrată, metoda de lucru, contract și abia apoi după tarif.
          </p>
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {pasiAlegere.map(([title, text], index) => (
              <article key={title} className="rounded-3xl border border-white/8 bg-[#090d1c] p-7">
                <span className="text-sm font-semibold text-violet-300">Pasul {index + 1}</span>
                <h3 className="mt-4 text-xl font-semibold">{title}</h3>
                <p className="mt-3 leading-7 text-slate-400">{text}</p>
              </article>
            ))}
            <article className="rounded-3xl border border-violet-400/20 bg-violet-500/[.06] p-7">
              <span className="text-sm font-semibold text-violet-300">Reper</span>
              <h3 className="mt-4 text-xl font-semibold">Ce înseamnă un raport bun</h3>
              <p className="mt-3 leading-7 text-slate-400">
                Constatări legate de documente, diferențe explicate și recomandări pe care administratorul le poate aplica. Structura completă este în{" "}
                <Link href="/blog/raportul-de-cenzor-model-complet-2026" className="text-violet-300 underline underline-offset-4 hover:text-violet-200">modelul de raport de cenzor</Link>.
              </p>
            </article>
          </div>

          <div className="mt-14 grid gap-8 lg:grid-cols-2">
            <div className="rounded-3xl border border-white/10 bg-white/[.03] p-8">
              <h3 className="text-2xl font-bold">Ce trebuie să scrie în contract</h3>
              <p className="mt-3 leading-7 text-slate-400">Multe neînțelegeri dintre asociații și firmele de cenzorat pornesc de la un contract vag. Caută explicit:</p>
              <ul className="mt-5 space-y-3 text-slate-300">
                {clauzeContract.map(item => (
                  <li key={item} className="flex gap-3"><span className="mt-0.5 text-violet-300">✓</span><span>{item}</span></li>
                ))}
              </ul>
              <p className="mt-5 leading-7 text-slate-400">
                Clauzele explicate una câte una sunt în ghidul despre{" "}
                <Link href="/blog/contract-firma-de-cenzorat-clauze-de-verificat" className="text-violet-300 underline underline-offset-4 hover:text-violet-200">contractul cu o firmă de cenzorat</Link>.
              </p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/[.03] p-8">
              <h3 className="text-2xl font-bold">Semnale că oferta nu e potrivită</h3>
              <p className="mt-3 leading-7 text-slate-400">Treci mai departe dacă firma:</p>
              <ul className="mt-5 space-y-3 text-slate-300">
                {semnaleAlarma.map(item => (
                  <li key={item} className="flex gap-3"><span className="mt-0.5 text-rose-300">✕</span><span>{item}</span></li>
                ))}
              </ul>
              <p className="mt-5 leading-7 text-slate-400">
                Cum citești o ofertă înainte de vot:{" "}
                <Link href="/blog/oferta-de-cenzorat-semnale-de-alarma-inainte-sa-votezi" className="text-violet-300 underline underline-offset-4 hover:text-violet-200">semnalele de alarmă dintr-o ofertă de cenzorat</Link>.
              </p>
            </div>
          </div>

          <div className="mt-8 grid gap-8 lg:grid-cols-2">
            <div className="rounded-3xl border border-white/10 bg-white/[.03] p-8">
              <h3 className="text-2xl font-bold">Prețul, pe aceeași unitate</h3>
              <p className="mt-3 leading-7 text-slate-400">
                Prețul depinde de numărul de apartamente, de câți furnizori și fonduri are asociația și de frecvența verificărilor. Ca să compari corect, cere fiecărei firme prețul pe apartament pe lună și totalul pentru asociația ta. La VoSmart tarifele sunt publice: {scrieLei(PACHETE_ASOCIATIE.smart.leiPeApartament)} lei pe apartament pe lună în pachetul {PACHETE_ASOCIATIE.smart.nume} și {scrieLei(PACHETE_ASOCIATIE.premium.leiPeApartament)} lei în pachetul {PACHETE_ASOCIATIE.premium.nume}. Pentru 40 de apartamente, asta înseamnă {scrieLei(PACHETE_ASOCIATIE.smart.leiPeApartament * 40)}, respectiv {scrieLei(PACHETE_ASOCIATIE.premium.leiPeApartament * 40)} lei pe lună.
              </p>
              <p className="mt-4 leading-7 text-slate-400">
                Contractul VoSmart nu are perioadă minimă obligatorie și se reziliază cu 30 de zile preaviz. Detaliile pachetelor sunt pe pagina de{" "}
                <a href="https://www.vosmart.ro/" className="text-violet-300 underline underline-offset-4 hover:text-violet-200">servicii de cenzorat</a>.
              </p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/[.03] p-8">
              <h3 className="text-2xl font-bold">Cum se contractează, formal</h3>
              <ol className="mt-5 space-y-3 text-slate-300">
                {[
                  "Adunarea generală aprobă alegerea firmei și consemnează decizia în hotărâre.",
                  "Comitetul executiv, cu mandatul adunării generale, semnează contractul de prestări servicii (Legea 196/2018, art. 46 alin. 2).",
                  "Administratorul este anunțat și predă documentele pentru verificarea inițială.",
                  "Se stabilește calendarul verificărilor și al rapoartelor.",
                ].map((item, index) => (
                  <li key={item} className="flex gap-3"><span className="font-semibold text-violet-300">{index + 1}.</span><span>{item}</span></li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Ce include serviciul (04.12.2026) ───
          Preluat din ce-includ-serviciile-de-cenzorat (scos cu 301). Atribuțiile legale (execuția
          bugetului, casieria, raportul anual) citate din art. 61, ca pe /cenzorat-ceccar.
          Lăsat deoparte: „consultanță legală” din articol — cenzorul semnalează, nu dă consultanță. */}
      <section id="ce-include" className="border-y border-white/8 bg-white/[.025] px-5 py-24 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-semibold uppercase tracking-[.22em] text-cyan-300">Aria verificării</p>
          <h2 className="mt-4 max-w-4xl text-3xl font-bold sm:text-5xl">Ce include, concret, serviciul unei firme de cenzorat</h2>
          <p className="mt-6 max-w-3xl leading-8 text-slate-400">
            Cenzoratul este o funcție de supraveghere și verificare independentă. Administratorul încasează, plătește și întocmește listele; cenzorul controlează că toate acestea sunt corecte și documentate. Pentru detaliile serviciului la nivel de asociație, vezi{" "}
            <Link href="/cenzorat-asociatii" className="text-cyan-300 underline underline-offset-4 hover:text-cyan-200">cenzorat asociații de proprietari</Link>.
          </p>
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {componenteServiciu.map(([title, text], index) => (
              <article key={title} className="rounded-3xl border border-white/8 bg-[#090d1c] p-7">
                <span className="text-sm font-semibold text-cyan-300">0{index + 1}</span>
                <h3 className="mt-4 text-xl font-semibold">{title}</h3>
                <p className="mt-3 leading-7 text-slate-400">{text}</p>
              </article>
            ))}
          </div>

          <h3 className="mt-16 text-2xl font-bold">Cine face ce: cenzor și administrator</h3>
          <p className="mt-3 max-w-3xl leading-7 text-slate-400">
            Cele două roluri se verifică reciproc, de aceea nu pot fi în aceeași mână. Lista documentelor pe care le cere cenzorul este în{" "}
            <Link href="/blog/documente-verificate-de-cenzor" className="text-cyan-300 underline underline-offset-4 hover:text-cyan-200">ce documente verifică cenzorul</Link>.
          </p>
          <div className="mt-6 overflow-x-auto rounded-3xl border border-white/10">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead className="bg-white/[.05] text-slate-200">
                <tr>
                  <th className="px-5 py-4 font-semibold">Activitate</th>
                  <th className="px-5 py-4 font-semibold">Cenzor</th>
                  <th className="px-5 py-4 font-semibold">Administrator</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-slate-400">
                {cenzorVsAdministrator.map(([activitate, cenzor, administrator]) => (
                  <tr key={activitate}>
                    <td className="px-5 py-4 text-slate-300">{activitate}</td>
                    <td className="px-5 py-4">{cenzor}</td>
                    <td className="px-5 py-4">{administrator}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ─── Întrebări pentru prima discuție (04.12.2026) ───
          Cele 15 întrebări din intrebari-prima-discutie-cu-o-firma-de-cenzorat (scos cu 301).
          Grila de notare din articol rămâne în grila-de-punctaj-oferte-firma-de-cenzorat-model. */}
      <section id="prima-discutie" className="px-5 py-24 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-semibold uppercase tracking-[.22em] text-violet-300">Înainte să semnezi</p>
          <h2 className="mt-4 max-w-4xl text-3xl font-bold sm:text-5xl">15 întrebări pentru prima discuție cu o firmă de cenzorat</h2>
          <p className="mt-6 max-w-3xl leading-8 text-slate-400">
            Pune aceleași întrebări tuturor firmelor, la telefon sau pe email, și notează răspunsurile. Lista e valabilă pentru orice firmă, inclusiv pentru noi. Răspunsurile vagi („depinde”, „ne înțelegem noi”) sunt și ele un răspuns. Ca să le compari, dă fiecărui răspuns 0 (lipsă), 1 (vag) sau 2 (precis, în scris), după{" "}
            <Link href="/blog/grila-de-punctaj-oferte-firma-de-cenzorat-model" className="text-violet-300 underline underline-offset-4 hover:text-violet-200">modelul de grilă de punctaj</Link>.
          </p>
          <div className="mt-12 grid gap-5 lg:grid-cols-2">
            {intrebariDiscutie.map(([grup, intrebari]) => (
              <article key={grup} className="rounded-3xl border border-white/8 bg-[#090d1c] p-7">
                <h3 className="text-xl font-semibold text-violet-200">{grup}</h3>
                <ol className="mt-5 space-y-4">
                  {intrebari.map(([intrebare, nota]) => (
                    <li key={intrebare}>
                      <p className="font-semibold text-slate-200">{intrebare}</p>
                      <p className="mt-1 leading-7 text-slate-400">{nota}</p>
                    </li>
                  ))}
                </ol>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Firmă sau persoană fizică (04.12.2026) ───
          Preluat din firma-de-cenzorat-vs-cenzor-individual (scos cu 301). Condițiile legale citate
          din art. 46 alin. (2) și art. 60 din Legea 196/2018, ca pe /cenzorat-ceccar.
          Lăsat deoparte: pragurile de apartamente din articol și afirmațiile despre art. 63 (durata
          mandatului, incompatibilități) — nu sunt verificate în repo. */}
      <section id="firma-sau-persoana" className="border-y border-white/8 bg-white/[.025] px-5 py-24 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-semibold uppercase tracking-[.22em] text-cyan-300">Comparație</p>
          <h2 className="mt-4 max-w-4xl text-3xl font-bold sm:text-5xl">Firmă de cenzorat sau cenzor persoană fizică</h2>
          <p className="mt-6 max-w-3xl leading-8 text-slate-400">
            Legea 196/2018 permite ambele variante, deci întrebarea nu e „care e legală”, ci care se potrivește asociației. Diferența nu stă în obligații — acestea sunt aceleași — ci în cine le duce la capăt și cât de sigur.
          </p>
          <div className="mt-10 overflow-x-auto rounded-3xl border border-white/10">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead className="bg-white/[.05] text-slate-200">
                <tr>
                  <th className="px-5 py-4 font-semibold">Criteriu</th>
                  <th className="px-5 py-4 font-semibold">Firmă de cenzorat</th>
                  <th className="px-5 py-4 font-semibold">Cenzor persoană fizică</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-slate-400">
                {firmaVsPersoana.map(([criteriu, firma, persoana]) => (
                  <tr key={criteriu}>
                    <td className="px-5 py-4 font-semibold text-slate-300">{criteriu}</td>
                    <td className="px-5 py-4 leading-6">{firma}</td>
                    <td className="px-5 py-4 leading-6">{persoana}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <div className="rounded-3xl border border-white/10 bg-[#090d1c] p-7">
              <h3 className="text-xl font-semibold">Când se potrivește o firmă</h3>
              <ul className="mt-4 space-y-3 leading-7 text-slate-400">
                <li>Asociația are multe apartamente, mai multe scări sau mai multe fonduri, deci un volum mare de documente.</li>
                <li>Există tensiuni între proprietari și administrator ori suspiciuni de nereguli, iar raportul trebuie să reziste la contestare.</li>
                <li>Nimeni din bloc nu îndeplinește condițiile legale sau nu are timp pentru tot mandatul.</li>
              </ul>
            </div>
            <div className="rounded-3xl border border-white/10 bg-[#090d1c] p-7">
              <h3 className="text-xl font-semibold">Când poate fi suficientă o persoană</h3>
              <ul className="mt-4 space-y-3 leading-7 text-slate-400">
                <li>Asociația e mică, cu evidență simplă și fără istoric de probleme.</li>
                <li>Un proprietar îndeplinește condițiile de studii cerute de lege și se poate implica pe tot mandatul.</li>
                <li>Proprietarii acceptă riscul ca verificarea să depindă de disponibilitatea unei singure persoane.</li>
              </ul>
            </div>
          </div>
          <p className="mt-8 max-w-3xl leading-8 text-slate-400">
            Oricare variantă alegeți, cereți în scris calificarea, forma în care lucrează cenzorul și un exemplu de raport. Dacă vă interesează și un expert contabil membru CECCAR, vedeți ce cere de fapt legea pe pagina de{" "}
            <Link href="/cenzorat-ceccar" className="text-cyan-300 underline underline-offset-4 hover:text-cyan-200">cenzorat CECCAR</Link>.
          </p>
        </div>
      </section>

      <section className="px-5 py-24 sm:px-6">
        <div className="mx-auto grid max-w-7xl gap-8 rounded-[2rem] border border-cyan-400/15 bg-gradient-to-br from-cyan-400/[.08] via-violet-500/[.05] to-transparent p-8 md:grid-cols-2 md:p-12">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[.22em] text-cyan-300">Primul cenzorat cu AI</p>
            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">Verificare asistată de AI, concluzii asumate de specialist</h2>
          </div>
          <div className="space-y-5 leading-8 text-slate-300">
            <p>
              VoSmart folosește inteligența artificială pentru a parcurge volumul de documente, a reconcilia sumele și a semnala preliminar diferențele. Asta scurtează partea mecanică a verificării și lasă timp pentru analiza situațiilor care chiar contează.
            </p>
            <p>
              AI-ul nu emite concluzii autonome. Fiecare observație este validată de un specialist înainte de a intra în raport, iar responsabilitatea profesională rămâne integral a firmei. Modul de funcționare este explicat în{" "}
              <Link href="/platforma-ai-cenzorat" className="text-cyan-300 underline underline-offset-4 hover:text-cyan-200">pagina platformei AI</Link>.
            </p>
          </div>
        </div>
      </section>

      <section className="px-5 pb-8 sm:px-6">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 rounded-3xl border border-cyan-400/20 bg-cyan-400/[.06] p-7 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[.2em] text-cyan-300">Serviciul complet</p>
            <h2 className="mt-2 text-2xl font-bold">Cauți detalii despre cenzoratul asociației tale?</h2>
            <p className="mt-2 text-slate-400">Vezi aria verificării, procesul de lucru și etapele mandatului pe pagina dedicată serviciului.</p>
          </div>
          <Link href="/cenzorat-asociatii" className="shrink-0 rounded-xl border border-cyan-300/30 px-5 py-3 text-center font-semibold text-cyan-200 transition hover:bg-cyan-300/10">
            Cenzorat asociații →
          </Link>
        </div>
      </section>

      <section id="intrebari" className="px-5 py-24 sm:px-6">
        <div className="mx-auto max-w-4xl">
          <p className="text-center text-sm font-semibold uppercase tracking-[.22em] text-violet-300">Întrebări frecvente</p>
          <h2 className="mt-4 text-center text-3xl font-bold sm:text-5xl">Despre firmele de cenzorat</h2>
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
          <h2 className="text-3xl font-bold sm:text-5xl">Vrei o firmă de cenzorat pentru asociația ta?</h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-violet-100">Spune-ne numărul de apartamente și perioada de verificat. Primești pașii concreți și o ofertă adaptată dimensiunii asociației.</p>
          <Link href="/#contact" className="mt-8 inline-flex rounded-xl bg-white px-7 py-3.5 font-semibold text-violet-800 transition hover:bg-violet-50">Solicită o ofertă</Link>
        </div>
      </section>

      <footer className="border-t border-white/10 px-5 py-10 text-sm text-slate-400 sm:px-6">
        <Ecosistem className="mx-auto mb-6 max-w-7xl" />
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-5 sm:flex-row">
          <p>© 2026 VoSmart · Firmă de cenzorat pentru asociații de proprietari.</p>
          <div className="flex flex-wrap gap-5">
            <Link href="/cenzorat-asociatii" className="hover:text-white">Cenzorat asociații</Link>
            <Link href="/cenzorat-blocuri" className="hover:text-white">Cenzorat blocuri</Link>
            <Link href="/audit-financiar-contabil" className="hover:text-white">Audit financiar-contabil</Link>
            <Link href="/cenzorat-ceccar" className="hover:text-white">Cenzorat CECCAR</Link>
            <Link href="/blog" className="hover:text-white">Ghiduri</Link>
            <a href="mailto:office@vosmart.ro" className="hover:text-white">office@vosmart.ro</a>
          </div>
        </div>
      </footer>
    </main>
  )
}
