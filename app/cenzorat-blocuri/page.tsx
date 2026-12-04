import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Ecosistem } from "@/app/components/Ecosistem";
import { PACHETE_ASOCIATIE, costLunar, scrieLei } from "@/lib/preturi";

const canonical = "https://www.vosmart.ro/cenzorat-blocuri"

export const metadata: Metadata = {
  title: "Cenzorat blocuri — control financiar asociații",
  description:
    "Cenzorat blocuri pentru asociațiile de proprietari: verificarea listelor de întreținere, a fondurilor și a cheltuielilor pe scări, cu raport de cenzor online.",
  keywords: [
    "cenzorat blocuri",
    "cenzor bloc",
    "cenzorat asociatii de bloc",
    "verificare intretinere bloc",
    "control financiar bloc",
    "cenzorat scari de bloc",
  ],
  alternates: { canonical },
  openGraph: {
    type: "website",
    locale: "ro_RO",
    url: canonical,
    title: "Cenzorat blocuri pentru asociații de proprietari | VoSmart",
    description:
      "Verificăm întreținerea, fondurile și cheltuielile pe scări, inclusiv pentru asociațiile cu mai multe blocuri.",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "VoSmart — cenzorat blocuri" }],
  },
}

const specifics = [
  ["Repartizarea pe scări și tronsoane", "La blocurile cu mai multe scări, cheltuielile comune se împart după criterii diferite. Verificăm dacă repartizarea respectă hotărârile asociației și tipul fiecărei cheltuieli."],
  ["Consumuri de apă și diferențe", "Diferența dintre contorul de branșament și suma contoarelor din apartamente este cea mai contestată linie din listă. Urmărim modul de repartizare și consecvența lunară."],
  ["Cheltuieli pe cotă-parte indiviză", "Reparațiile la structură, fațadă, acoperiș sau subsol se repartizează pe cotă-parte, nu pe număr de persoane. Verificăm aplicarea corectă a criteriului."],
  ["Ascensor și părți comune parțiale", "Costul liftului și al altor părți comune parțiale privește doar proprietarii care le folosesc. Confirmăm că excluderile sunt aplicate consecvent."],
  ["Restanțe și penalități", "Verificăm modul de calcul al penalităților, respectarea plafonului aprobat și evidența separată a sumelor restante pe apartament."],
  ["Fondurile blocului", "Fondul de rulment și fondul de reparații trebuie urmărite distinct de cheltuielile curente, cu solduri reconciliate cu extrasele bancare."],
]

const steps = [
  ["01", "Preluăm evidențele blocului", "Liste de întreținere, facturi de utilități, extrase bancare, registrul de casă și hotărârile adunării generale."],
  ["02", "Reconstituim repartizarea", "Recalculăm cheltuielile pe apartamente și comparăm rezultatul cu listele afișate proprietarilor."],
  ["03", "Izolăm diferențele", "Fiecare abatere este documentată cu luna, suma și documentul-sursă, apoi discutată cu administratorul."],
  ["04", "Emitem raportul de cenzor", "Livrăm constatările, concluziile și recomandările într-un format pe care proprietarii îl pot citi și verifica."],
]

// ── Conținut preluat din articolele unite în pagină (04.12.2026) ──
// Search Console (04.09–02.12.2026): pagina era concurată pe „cenzor bloc” de articolele
// cenzorat-blocuri-cu-ai-avantaje și cine-face-cenzorul-blocului-vecin-sau-firma, care se
// scot cu 301 spre pagina asta. Scoase la preluare, pentru că nu se sprijină pe date reale:
// procentele de precizie („>98%”), orele de lucru, costurile „de piață” și „atestat CECCAR”.

// Prețurile vin din lib/preturi.ts (aceeași sursă ca pagina principală și plata Stripe),
// ca exemplul de mai jos să nu rămână în urmă la o schimbare de tarif.
const EXEMPLU_APARTAMENTE = 40
const smart = PACHETE_ASOCIATIE.smart
const premium = PACHETE_ASOCIATIE.premium
const smartLuna = costLunar("smart", EXEMPLU_APARTAMENTE).lei
const premiumLuna = costLunar("premium", EXEMPLU_APARTAMENTE).lei

// Vecin voluntar sau firmă — comparația din cine-face-cenzorul-blocului-vecin-sau-firma.
const comparatie = [
  ["Cost", "Zero sau simbolic", "Preț fix pe apartament, scris în contract"],
  ["Timp disponibil", "Depinde de programul lui", "Program de verificări stabilit în scris"],
  ["Pregătire", "Variabilă", "Metodă de lucru repetabilă"],
  ["Independență față de administrator", "Poate fi afectată de relațiile de vecinătate", "Relație strict contractuală"],
  ["Continuitate", "Se oprește dacă se mută, se îmbolnăvește sau renunță", "Înlocuire prevăzută în contract"],
  ["Raport", "Adesea scurt, uneori doar verbal", "Raport scris, cu constatări și recomandări"],
]

// Când merită discutată trecerea la o firmă.
const semnale = [
  "cenzorul actual nu mai prezintă rapoarte sau le prezintă doar la adunarea anuală;",
  "verificările se fac „din ochi”, fără extrase, registru de casă și facturi;",
  "volumul de documente al blocului depășește timpul unui voluntar;",
  "există un conflict între proprietari și administrator și e nevoie de cineva care nu e parte;",
  "s-a schimbat administratorul și gestiunea trebuie verificată la predare;",
  "voluntarul vrea să renunțe și nu se găsește înlocuitor.",
]

// Ce face aplicația și ce rămâne la om — din cenzorat-blocuri-cu-ai-avantaje, fără cifre de precizie.
const aiFace = [
  ["Organizează documentele", "Facturile, extrasele, contractele și listele încărcate sunt clasificate și citite, fără transcriere de mână."],
  ["Verifică încrucișat", "Facturile furnizorilor față de pozițiile din listă, plățile din extrase față de facturi, cheltuielile față de bugetul aprobat."],
  ["Semnalează anomalii", "Aceeași factură plătită de două ori, sume ieșite din istoricul unui furnizor, variații neexplicate ale fondului de rulment."],
  ["Pregătește draftul", "Constatările sunt puse într-un draft de raport, pe care specialistul îl verifică înainte de publicare."],
]

const faqs = [
  ["Ce înseamnă cenzorat pentru un bloc de locuințe?", "Este controlul financiar-contabil intern al asociației de proprietari care administrează blocul: verificarea încasărilor, a plăților, a listelor de întreținere, a fondurilor și a documentelor justificative, cu emiterea unui raport de cenzor conform Legii 196/2018."],
  ["Este obligatoriu cenzorul la asociațiile de bloc?", "Da. Legea 196/2018 prevede că asociația de proprietari trebuie să aibă asigurată activitatea de control financiar-contabil intern, printr-un cenzor sau o comisie de cenzori, indiferent de mărimea blocului."],
  ["Cum se verifică lista de întreținere a blocului?", "Se verifică sursa fiecărei cheltuieli, criteriul de repartizare aplicat, corespondența cu facturile furnizorilor și consecvența față de lunile anterioare. Procedura este detaliată în ghidul despre verificarea listelor de întreținere."],
  ["Ce se întâmplă dacă blocul are mai multe scări?", "Cheltuielile comune tuturor scărilor se repartizează diferit față de cele specifice unei singure scări. Cenzorul confirmă că separarea este aplicată corect și că proprietarii nu plătesc costuri care nu îi privesc."],
  ["Poate cenzorul verifica diferențele la apă?", "Da. Diferența dintre contorul de branșament și contoarele individuale intră în aria verificării: se urmărește modul de repartizare aprobat de asociație și aplicarea lui consecventă în fiecare lună."],
  ["Cât durează verificarea unui bloc?", "Depinde de numărul de apartamente și de perioada analizată. Analiza preliminară asistată de AI reduce semnificativ timpul necesar parcurgerii documentelor, iar concluziile sunt validate de un specialist."],
  // Întrebări noi (04.12.2026), din articolele unite: cenzorat-blocuri-cu-ai-avantaje, cine-face-cenzorul-blocului-vecin-sau-firma.
  ["Poate fi cenzor de bloc un vecin fără pregătire de contabil?", "Legea nu cere ca cenzorul să fie contabil sau membru CECCAR; adunarea generală alege persoana în care are încredere. În practică, calitatea verificărilor depinde de timpul și de metoda pe care le are cel ales."],
  ["Cât costă un cenzor de bloc la VoSmart?", `Prețul este fix pe apartament: ${scrieLei(smart.leiPeApartament)} lei pe lună în pachetul ${smart.nume} și ${scrieLei(premium.leiPeApartament)} lei pe lună în pachetul ${premium.nume}. Pentru un bloc cu ${EXEMPLU_APARTAMENTE} de apartamente, asta înseamnă ${scrieLei(smartLuna)}, respectiv ${scrieLei(premiumLuna)} lei pe lună.`],
  ["Cine decide schimbarea cenzorului blocului?", "Adunarea generală a proprietarilor, prin vot, după regulile din statut și din hotărârile asociației. Propunerea se pune pe ordinea de zi și se consemnează în hotărâre."],
  ["Este legal cenzoratul blocului făcut cu ajutorul AI?", "Legea 196/2018 nu impune o metodă de lucru. AI-ul este un instrument al cenzorului, ca un program de contabilitate: organizează și compară documentele, iar concluziile și raportul rămân ale specialistului care le validează."],
]

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": `${canonical}#service`,
      name: "Cenzorat pentru asociațiile de proprietari din blocuri",
      serviceType: "Control financiar-contabil intern al asociației de proprietari",
      provider: { "@id": "https://www.vosmart.ro/#organization" },
      areaServed: { "@type": "Country", name: "România" },
      audience: { "@type": "Audience", audienceType: "Asociații de proprietari din blocuri de locuințe" },
      url: canonical,
      description: metadata.description,
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "VoSmart", item: "https://www.vosmart.ro/" },
        { "@type": "ListItem", position: 2, name: "Cenzorat blocuri", item: canonical },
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

export default function CenzoratBlocuriPage() {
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
        <div className="pointer-events-none absolute left-1/2 top-0 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-cyan-500/12 blur-[120px]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1.08fr_.92fr]">
          <div>
            <div className="mb-6 inline-flex rounded-full border border-cyan-400/25 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-300">Blocuri și ansambluri rezidențiale</div>
            <h1 className="max-w-4xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-7xl">
              Cenzorat blocuri pentru asociațiile de proprietari
            </h1>
            <p className="mt-7 max-w-3xl text-lg leading-8 text-slate-300">
              Într-un bloc, aproape orice nemulțumire ajunge la aceeași întrebare: de ce apare suma asta în listă? VoSmart verifică evidențele asociației, recalculează repartizarea cheltuielilor și explică diferențele într-un raport de cenzor pe care proprietarii îl pot citi.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href="/#contact" className="inline-flex justify-center rounded-xl bg-gradient-to-r from-violet-600 to-violet-500 px-6 py-3.5 font-semibold shadow-[0_0_35px_rgba(124,58,237,.35)] transition hover:brightness-110">Solicită o ofertă</Link>
              <a href="#verificari" className="inline-flex justify-center rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 font-semibold transition hover:bg-white/10">Vezi ce verificăm</a>
            </div>
            <div className="mt-10 flex flex-wrap gap-3 text-sm text-slate-300">
              {['Blocuri cu mai multe scări', 'Recalculul întreținerii', 'Raport online'].map(item => <span key={item} className="rounded-full border border-white/10 bg-white/[.04] px-4 py-2">✓ {item}</span>)}
            </div>
          </div>

          <div className="relative rounded-[2rem] border border-white/10 bg-gradient-to-br from-white/[.08] to-white/[.02] p-7 shadow-2xl sm:p-9">
            <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-cyan-400/15 blur-3xl" />
            <p className="text-sm font-semibold uppercase tracking-[.22em] text-cyan-300">Specific blocurilor</p>
            <h2 className="mt-4 text-3xl font-bold">Problemele apar în repartizare, nu în totaluri</h2>
            <p className="mt-4 leading-7 text-slate-400">
              Totalul cheltuielilor poate fi corect, iar lista să fie totuși greșită: e suficient ca o cheltuială să fie împărțită după criteriul nepotrivit.
            </p>
            <div className="mt-8 space-y-4">
              {['Cheltuieli pe persoană vs. pe cotă-parte', 'Diferențe de consum la apă', 'Costuri de lift și părți comune parțiale', 'Penalități calculate peste plafonul aprobat'].map((item, index) => (
                <div key={item} className="flex items-center gap-4 rounded-2xl border border-white/8 bg-black/20 p-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-cyan-500/15 font-semibold text-cyan-300">{index + 1}</span>
                  <span className="text-slate-200">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="verificari" className="border-y border-white/8 bg-white/[.025] px-5 py-24 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-semibold uppercase tracking-[.22em] text-cyan-300">Aria verificării</p>
          <h2 className="mt-4 max-w-3xl text-3xl font-bold sm:text-5xl">Ce verificăm într-un bloc de locuințe</h2>
          <p className="mt-6 max-w-3xl leading-8 text-slate-400">
            Verificarea pornește de la lista de întreținere și merge în urmă până la documentul care a generat fiecare sumă. Metoda completă este descrisă în ghidul despre{" "}
            <Link href="/blog/verificarea-listelor-de-intretinere-de-catre-cenzor" className="text-cyan-300 underline underline-offset-4 hover:text-cyan-200">verificarea listelor de întreținere de către cenzor</Link>.
          </p>
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {specifics.map(([title, text], index) => (
              <article key={title} className="rounded-3xl border border-white/8 bg-[#090d1c] p-7 transition hover:-translate-y-1 hover:border-cyan-400/25">
                <span className="text-sm font-semibold text-cyan-300">0{index + 1}</span>
                <h3 className="mt-4 text-xl font-semibold">{title}</h3>
                <p className="mt-3 leading-7 text-slate-400">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-24 sm:px-6">
        <div className="mx-auto max-w-7xl rounded-3xl border border-white/10 bg-white/[.03] p-8 md:p-10">
          <h2 className="text-2xl font-bold sm:text-3xl">Obligațiile legale ale asociației de bloc</h2>
          <div className="mt-6 grid gap-6 leading-8 text-slate-300 md:grid-cols-2">
            <div className="space-y-4">
              <p>
                Legea 196/2018 nu face distincție între blocuri mari și blocuri mici: orice asociație de proprietari trebuie să aibă asigurat controlul financiar-contabil intern. Cenzorul verifică gestiunea, urmărește fondurile și prezintă raportul în fața adunării generale.
              </p>
              <p>
                Obligația nu dispare dacă asociația are un administrator autorizat sau o firmă de contabilitate. Rolurile sunt separate tocmai pentru ca cineva independent de execuție să confirme corectitudinea evidențelor. Detalii în articolul despre{" "}
                <Link href="/blog/cenzorat-blocuri-obligatii-legale" className="text-cyan-300 underline underline-offset-4 hover:text-cyan-200">obligațiile legale la cenzoratul blocurilor</Link>.
              </p>
            </div>
            <div className="space-y-4">
              <p>
                În practică, cele mai multe litigii dintre proprietari și asociație pornesc de la sume din lista de întreținere pe care nimeni nu le poate justifica documentat. Un mandat de cenzorat activ previne situația: diferențele sunt prinse lunar, nu după doi ani.
              </p>
              <p>
                Cenzorul verifică activitatea administratorului, dar nu o înlocuiește. Dacă asociația caută separat un administrator, o poate face printr-o firmă independentă de administrare imobile precum{" "}
                <a href="https://decoimob.ro/administrare-imobile" className="text-cyan-300 underline underline-offset-4 hover:text-cyan-200" rel="noopener">DecoImob</a>{" "}
                — o companie distinctă, nu un serviciu VoSmart.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="proces" className="border-y border-white/8 bg-white/[.025] px-5 py-24 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[.22em] text-violet-300">Proces</p>
              <h2 className="mt-4 text-3xl font-bold sm:text-5xl">Cum decurge verificarea</h2>
              <p className="mt-6 leading-8 text-slate-400">
                Patru etape, fiecare cu livrabil propriu. Nimic nu rămâne la stadiul de discuție verbală cu administratorul.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {steps.map(([number, title, text]) => (
                <div key={number} className="rounded-3xl border border-white/10 bg-gradient-to-br from-cyan-500/[.08] to-transparent p-6">
                  <span className="text-sm font-bold text-cyan-300">{number}</span>
                  <h3 className="mt-4 text-xl font-semibold">{title}</h3>
                  <p className="mt-3 leading-7 text-slate-400">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Secțiuni adăugate pe 04.12.2026, din articolele unite în pagină (scoase cu 301):
          cine-face-cenzorul-blocului-vecin-sau-firma și cenzorat-blocuri-cu-ai-avantaje.
          De ce: cele două articole concurau pagina pe „cenzor bloc”. */}
      <section id="vecin-sau-firma" className="px-5 py-24 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-semibold uppercase tracking-[.22em] text-cyan-300">Cine face cenzorul blocului</p>
          <h2 className="mt-4 max-w-3xl text-3xl font-bold sm:text-5xl">Cenzor bloc: un vecin sau o firmă?</h2>
          <div className="mt-8 grid gap-8 leading-8 text-slate-300 lg:grid-cols-2">
            <p>
              Legea 196/2018 cere ca asociația să aibă control financiar-contabil intern, prin cenzor sau comisie de cenzori, dar nu cere ca persoana să fie membră CECCAR. În blocuri se întâlnesc două variante: un proprietar-voluntar ales de adunarea generală, adesea cineva cu pregătire în contabilitate sau pur și simplu un vecin de încredere, ori o{" "}
              <Link href="/firma-de-cenzorat" className="text-cyan-300 underline underline-offset-4 hover:text-cyan-200">firmă de cenzorat</Link>{" "}
              care preia funcția prin contract.
            </p>
            <p>
              Rândul cel mai important din comparația de mai jos este independența. Un cenzor care locuiește pe aceeași scară cu administratorul sau cu președintele ezită uneori să pună întrebările incomode. O firmă nu are această presiune, iar relația ei cu asociația e scrisă în contract. Regulile generale, valabile pentru orice asociație, sunt pe pagina de{" "}
              <Link href="/cenzorat-asociatii" className="text-cyan-300 underline underline-offset-4 hover:text-cyan-200">cenzorat asociații de proprietari</Link>.
            </p>
          </div>

          <div className="mt-10 overflow-x-auto rounded-3xl border border-white/10">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="bg-white/[.04] text-slate-200">
                <tr>
                  <th className="px-5 py-4 font-semibold">Criteriu</th>
                  <th className="px-5 py-4 font-semibold">Vecin voluntar</th>
                  <th className="px-5 py-4 font-semibold">Firmă de cenzorat</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/8 text-slate-400">
                {comparatie.map(([criteriu, vecin, firma]) => (
                  <tr key={criteriu}>
                    <td className="px-5 py-4 font-medium text-slate-200">{criteriu}</td>
                    <td className="px-5 py-4">{vecin}</td>
                    <td className="px-5 py-4">{firma}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-14 grid gap-8 lg:grid-cols-2">
            <div className="rounded-3xl border border-white/10 bg-white/[.03] p-7">
              <h3 className="text-xl font-semibold">Semnale că blocul ar trebui să treacă la o firmă</h3>
              <ul className="mt-4 list-disc space-y-2 pl-5 leading-7 text-slate-300">
                {semnale.map(item => <li key={item}>{item}</li>)}
              </ul>
              <p className="mt-4 leading-7 text-slate-400">
                Dacă asociația a rămas complet fără cenzor, pașii sunt alții și mai urgenți:{" "}
                <Link href="/blog/asociatia-nu-are-cenzor-ce-faci" className="text-cyan-300 underline underline-offset-4 hover:text-cyan-200">asociația nu are cenzor, ce faci</Link>.
              </p>
            </div>
            <div className="rounded-3xl border border-cyan-400/20 bg-cyan-400/[.05] p-7">
              {/* Cifrele se calculează din lib/preturi.ts, nu se scriu de mână. */}
              <h3 className="text-xl font-semibold">Cât costă, la prețurile VoSmart</h3>
              <p className="mt-4 leading-7 text-slate-300">
                Prețul este fix pe apartament: <strong className="text-white">{scrieLei(smart.leiPeApartament)} lei pe lună</strong> în pachetul {smart.nume} și <strong className="text-white">{scrieLei(premium.leiPeApartament)} lei pe lună</strong> în pachetul {premium.nume}. Pentru un bloc cu {EXEMPLU_APARTAMENTE} de apartamente: {scrieLei(smartLuna)} lei pe lună ({scrieLei(smartLuna * 12)} lei pe an) la {smart.nume}, respectiv {scrieLei(premiumLuna)} lei pe lună ({scrieLei(premiumLuna * 12)} lei pe an) la {premium.nume}.
              </p>
              <p className="mt-4 leading-7 text-slate-400">
                {smart.nume}: documente încărcate online, analiză asistată de AI, draft de raport verificat de un specialist înainte de publicare. {premium.nume}: tot ce are {smart.nume}, plus verificare aprofundată de un cenzor uman, recomandări personalizate și prioritate la procesare. Calculul pe mai multe mărimi de asociație e în articolul despre{" "}
                <Link href="/blog/costul-serviciilor-de-cenzorat" className="text-cyan-300 underline underline-offset-4 hover:text-cyan-200">costul serviciilor de cenzorat</Link>.
              </p>
            </div>
          </div>

          <h3 className="mt-14 text-2xl font-semibold">Cum propui schimbarea în adunarea generală</h3>
          <ol className="mt-6 grid gap-4 leading-7 text-slate-300 md:grid-cols-2">
            <li className="rounded-2xl border border-white/8 bg-black/20 p-5"><strong className="text-white">1. Discută cu cenzorul actual.</strong> Scopul e verificarea bună, nu schimbarea în sine; dacă el vrea să renunțe, discuția e simplă.</li>
            <li className="rounded-2xl border border-white/8 bg-black/20 p-5"><strong className="text-white">2. Cere două sau trei oferte</strong> cu aceleași cerințe pentru toți, ca să fie comparabile; ajută{" "}<Link href="/blog/cerere-de-oferta-servicii-de-cenzorat-model" className="text-cyan-300 underline underline-offset-4 hover:text-cyan-200">modelul de cerere de ofertă</Link>.</li>
            <li className="rounded-2xl border border-white/8 bg-black/20 p-5"><strong className="text-white">3. Compară livrabilele, nu doar prețul:</strong> ce documente se verifică, cât de des, ce raport primești și cine te înlocuiește dacă persoana alocată nu mai poate.</li>
            <li className="rounded-2xl border border-white/8 bg-black/20 p-5"><strong className="text-white">4. Citește contractul înainte de vot:</strong> durată, preaviz, ce se întâmplă cu arhiva la încetare.</li>
            <li className="rounded-2xl border border-white/8 bg-black/20 p-5"><strong className="text-white">5. Pune punctul pe ordinea de zi</strong> și anunță proprietarii cu costul pe apartament, nu doar cu suma totală.</li>
            <li className="rounded-2xl border border-white/8 bg-black/20 p-5"><strong className="text-white">6. Votează și consemnează hotărârea;</strong> poți porni de la{" "}<Link href="/blog/model-hotarare-adunare-generala-numire-cenzor-bloc" className="text-cyan-300 underline underline-offset-4 hover:text-cyan-200">modelul de hotărâre pentru numirea cenzorului</Link>.</li>
          </ol>
          <p className="mt-6 max-w-3xl leading-8 text-slate-400">
            Nu promite proprietarilor că o firmă „garantează că nu vor mai fi probleme”. Cenzorul verifică, semnalează și recomandă; administratorul ține în continuare evidențele, iar adunarea generală decide. Promisiunea corectă e controlul independent și continuu.
          </p>
        </div>
      </section>

      <section id="ai" className="border-y border-white/8 bg-white/[.025] px-5 py-24 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-semibold uppercase tracking-[.22em] text-violet-300">Cenzorat blocuri cu AI</p>
          <h2 className="mt-4 max-w-3xl text-3xl font-bold sm:text-5xl">Ce face aplicația și ce rămâne la cenzor</h2>
          <p className="mt-6 max-w-3xl leading-8 text-slate-400">
            Un bloc produce în fiecare lună liste cu zeci de poziții, facturi de la mai mulți furnizori și extrase bancare. Verificate de mână, documentele acestea se parcurg pe sărite. Aplicația VoSmart preia partea de volum, iar specialistul se ocupă de interpretare. Cum sunt găsite diferențele e explicat în articolul despre{" "}
            <Link href="/blog/cum-detecteaza-ai-anomaliile-financiare-asociatie" className="text-cyan-300 underline underline-offset-4 hover:text-cyan-200">cum detectează AI-ul anomaliile financiare</Link>.
          </p>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {aiFace.map(([title, text]) => (
              <article key={title} className="rounded-3xl border border-white/8 bg-[#090d1c] p-6">
                <h3 className="text-lg font-semibold">{title}</h3>
                <p className="mt-3 leading-7 text-slate-400">{text}</p>
              </article>
            ))}
          </div>
          <div className="mt-10 grid gap-6 leading-8 text-slate-300 md:grid-cols-2">
            <p>
              Ce nu face AI-ul: nu decide ce înseamnă o diferență, nu propune descărcarea de gestiune și nu explică raportul proprietarilor. O factură dublă poate fi o greșeală de introducere sau o plată nejustificată; asta o stabilește omul, din documente și din discuția cu administratorul. Raportul final e verificat și validat înainte de publicare, pe structura din{" "}
              <Link href="/blog/raportul-de-cenzor-model-complet-2026" className="text-cyan-300 underline underline-offset-4 hover:text-cyan-200">modelul de raport de cenzor</Link>.
            </p>
            <p>
              Pentru asociație, avantajul e ritmul: diferențele se văd în luna în care apar, nu la adunarea anuală, iar fiecare constatare rămâne legată de documentul din care vine. Detaliile pachetelor sunt pe pagina de{" "}
              <a href="https://www.vosmart.ro/" className="text-cyan-300 underline underline-offset-4 hover:text-cyan-200">servicii de cenzorat</a>.
            </p>
          </div>
        </div>
      </section>

      <section className="px-5 pb-8 pt-24 sm:px-6">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 rounded-3xl border border-violet-400/20 bg-violet-400/[.06] p-7 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[.2em] text-violet-300">Contract cu o firmă</p>
            <h2 className="mt-2 text-2xl font-bold">Preferi un mandat asigurat de o firmă, nu de o persoană?</h2>
            <p className="mt-2 text-slate-400">Vezi ce înseamnă contractual un cenzorat prestat de o persoană juridică specializată.</p>
          </div>
          <Link href="/firma-de-cenzorat" className="shrink-0 rounded-xl border border-violet-300/30 px-5 py-3 text-center font-semibold text-violet-200 transition hover:bg-violet-300/10">
            Firmă de cenzorat →
          </Link>
        </div>
      </section>

      <section id="intrebari" className="px-5 py-24 sm:px-6">
        <div className="mx-auto max-w-4xl">
          <p className="text-center text-sm font-semibold uppercase tracking-[.22em] text-cyan-300">Întrebări frecvente</p>
          <h2 className="mt-4 text-center text-3xl font-bold sm:text-5xl">Despre cenzoratul blocurilor</h2>
          <div className="mt-12 divide-y divide-white/10 border-y border-white/10">
            {faqs.map(([question, answer]) => (
              <details key={question} className="group py-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 text-lg font-semibold">
                  {question}<span className="text-2xl font-light text-cyan-300 transition group-open:rotate-45">+</span>
                </summary>
                <p className="max-w-3xl pt-4 leading-7 text-slate-400">{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 pb-24 sm:px-6">
        <div className="mx-auto max-w-7xl rounded-[2rem] bg-gradient-to-r from-cyan-600 to-violet-600 p-8 text-center shadow-[0_0_80px_rgba(34,211,238,.18)] md:p-14">
          <h2 className="text-3xl font-bold sm:text-5xl">Blocul tău are nevoie de cenzor?</h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-cyan-50">Spune-ne câte apartamente și câte scări are asociația. Îți răspundem cu pașii de început și cu o ofertă adaptată.</p>
          <Link href="/#contact" className="mt-8 inline-flex rounded-xl bg-white px-7 py-3.5 font-semibold text-violet-800 transition hover:bg-violet-50">Solicită o ofertă</Link>
        </div>
      </section>

      <footer className="border-t border-white/10 px-5 py-10 text-sm text-slate-400 sm:px-6">
        <Ecosistem className="mx-auto mb-6 max-w-7xl" />
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-5 sm:flex-row">
          <p>© 2026 VoSmart · Cenzorat blocuri și asociații de proprietari.</p>
          <div className="flex flex-wrap gap-5">
            <Link href="/firma-de-cenzorat" className="hover:text-white">Firmă de cenzorat</Link>
            <Link href="/cenzorat-asociatii" className="hover:text-white">Cenzorat asociații</Link>
            <Link href="/audit-financiar-contabil" className="hover:text-white">Audit financiar-contabil</Link>
            <Link href="/blog" className="hover:text-white">Ghiduri</Link>
            <a href="mailto:office@vosmart.ro" className="hover:text-white">office@vosmart.ro</a>
          </div>
        </div>
      </footer>
    </main>
  )
}
