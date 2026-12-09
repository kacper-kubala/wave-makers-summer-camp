import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, ArrowUpRight, Check, Facebook, Instagram, Mail, MapPin, Phone } from "lucide-react"

export const metadata: Metadata = {
  title: "Nauka pływania – WaveMakers Sports Academy",
  description:
    "Indywidualne zajęcia nauki i doskonalenia pływania dla dzieci i dorosłych. Zajęcia trwają 30 minut, ceny od 50 zł za osobę.",
}

/* ------------------------------------------------------------------
 * DANE PODSTRONY (treści od Patryka) – tu zmienia się opisy i ceny.
 * ------------------------------------------------------------------ */

const intro =
  "Oferujemy indywidualne zajęcia nauki i doskonalenia pływania dla dzieci i dorosłych, dostosowane do wieku, umiejętności oraz potrzeb uczestnika."

const facts = [
  { label: "Doświadczenie", value: "7 lat" },
  { label: "Czas zajęć", value: "30 min" },
  { label: "Wielkość grupy", value: "1–6 osób" },
]

// Zdjęcia do pasa pod etapami nauki (kolejność = etapy 01–03)
const photos = [
  { src: "/images/nauka-plywania/oswojenie-z-woda.jpg", alt: "Uśmiechnięta dziewczynka w basenie", position: "object-center" },
  { src: "/images/nauka-plywania/podstawy-plywania.jpg", alt: "Chłopiec w okularkach pływa w basenie", position: "object-center" },
  { src: "/images/nauka-plywania/technika-w-torze.jpg", alt: "Dorosły pływak w czepku płynie w torze basenu", position: "object-[40%_center]" },
]

const outro =
  "Niezależnie od tego, czy dopiero zaczynasz swoją przygodę z pływaniem, czy chcesz poprawić swoje umiejętności, zapraszam na zajęcia z WaveMakers!"

// Na podstawie opisu Patryka: „Pomagam oswoić się z wodą, zdobyć podstawowe umiejętności
// pływackie oraz doskonalić technikę i rozwijać pewność siebie w wodzie.”
const stages = [
  {
    title: "Oswojenie z wodą",
    text: "Dla osób, które czują się w wodzie niepewnie. Zaczynamy spokojnie, od tego, co komfortowe.",
  },
  {
    title: "Podstawowe umiejętności",
    text: "Oddychanie, poślizg, praca rąk i nóg. Pierwsze samodzielnie przepłynięte odcinki.",
  },
  {
    title: "Technika i pewność siebie",
    text: "Dla tych, którzy już pływają i chcą robić to lepiej, szybciej i swobodniej.",
  },
]

const instructor = {
  name: "Patryk Wachowiec",
  image: "/images/instructors/patryk-wachowiec.jpg",
  bio: [
    "Jestem instruktorem pływania z 7-letnim doświadczeniem. Na co dzień pracuję również jako nauczyciel wychowania fizycznego oraz organizator obozów sportowo-rekreacyjnych dla dzieci.",
    "Pomagam oswoić się z wodą, zdobyć podstawowe umiejętności pływackie oraz doskonalić technikę i rozwijać pewność siebie w wodzie.",
  ],
  qualifications: [
    "Instruktor pływania, 7 lat doświadczenia",
    "Ratownik wodny",
    "Absolwent AWF w Warszawie, nauczyciel wychowania fizycznego",
    "Organizator obozów WaveMakers Summer Camp",
  ],
}

const prices = [
  { name: "Indywidualne", people: "1 osoba", price: "100 zł", perPerson: false },
  { name: "Duet", people: "2 osoby", price: "70 zł", perPerson: true },
  { name: "Trójka", people: "3 osoby", price: "60 zł", perPerson: true },
  { name: "Grupa", people: "4–6 osób", price: "50 zł", perPerson: true },
]

const location = {
  name: "Basen Kawęczyńska",
  venue: "Praski Kompleks Sportu i Rekreacji (PKSiR)",
  street: "ul. Kawęczyńska",
  city: "Warszawa, Praga-Północ",
  website: "https://pksir.pl",
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent("Praski Kompleks Sportu i Rekreacji, Kawęczyńska, Warszawa"),
}

const contact = {
  phoneLabel: "602 323 099",
  phoneHref: "tel:+48602323099",
  email: "wavemakersacademy@gmail.com",
}

/* ------------------------------------------------------------------ */

export default function SwimmingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-800">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="container flex items-center justify-between px-4 py-3 md:px-6">
          <Link href="/" className="relative h-10 w-40" aria-label="WaveMakers – strona główna">
            <Image src="/images/logo-color.png" alt="WaveMakers Logo" fill className="object-contain" sizes="160px" priority />
          </Link>
          <nav className="hidden items-center gap-8 text-sm text-slate-600 md:flex" aria-label="Nawigacja podstrony">
            <a href="#zajecia" className="hover:text-blue-700">Zajęcia</a>
            <a href="#instruktor" className="hover:text-blue-700">Instruktor</a>
            <a href="#cennik" className="hover:text-blue-700">Cennik</a>
            <a href="#zapisy" className="hover:text-blue-700">Zapisy</a>
          </nav>
          <Link href="/" className="inline-flex items-center gap-1.5 text-sm text-slate-600 hover:text-blue-700">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Obóz letni
          </Link>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero */}
        <section className="relative">
          <div className="relative h-[420px] md:h-[560px]">
            <Image
              src="/images/nauka-plywania/hero-nauka-z-instruktorem.jpg"
              alt="Dziewczynka w okularkach uczy się pływać, trzymana za ręce przez instruktora"
              fill
              priority
              sizes="100vw"
              className="object-cover object-[25%_35%] md:object-[center_40%]"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950/70 via-slate-950/30 to-transparent" />
            <div className="container relative flex h-full items-end px-4 pb-24 md:items-center md:px-6 md:pb-0">
              <div className="max-w-xl text-white">
                <p className="text-sm font-medium uppercase tracking-[0.2em] text-blue-200">WaveMakers · Nauka pływania</p>
                <h1 className="mt-4 text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl">
                  Nauka i doskonalenie pływania
                </h1>
                <p className="mt-5 max-w-md text-lg leading-relaxed text-white/90">Dla dzieci i dorosłych, na każdym poziomie.</p>
                <p className="mt-3 inline-flex items-center gap-2 text-sm text-white/80">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  {location.name} · Warszawa, Praga
                </p>
              </div>
            </div>
          </div>

          <div className="container relative -mt-16 px-4 md:px-6">
            <div className="grid grid-cols-3 overflow-hidden rounded-lg bg-blue-700 text-white shadow-xl md:grid-cols-[1.4fr_1fr_1fr_1fr]">
              <div className="col-span-3 border-b border-white/15 p-6 md:col-span-1 md:border-b-0 md:border-r md:p-8">
                <p className="leading-relaxed text-blue-50">{intro}</p>
                <a
                  href={contact.phoneHref}
                  className="mt-5 inline-flex items-center gap-2 rounded-md bg-white px-4 py-2.5 text-sm font-semibold text-blue-800 hover:bg-blue-50"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Zadzwoń: {contact.phoneLabel}
                </a>
              </div>
              {facts.map((f) => (
                <div key={f.label} className="flex flex-col justify-center border-r border-white/15 px-3 py-5 last:border-r-0 md:p-8">
                  <p className="text-xs leading-snug text-blue-200 md:text-sm">{f.label}</p>
                  <p className="mt-1 text-xl font-bold tracking-tight sm:text-2xl md:text-4xl">{f.value}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Zajęcia */}
        <section id="zajecia" className="scroll-mt-20">
          <div className="container grid gap-10 px-4 py-16 md:px-6 md:py-24 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="text-sm font-medium uppercase tracking-[0.2em] text-blue-700">Zajęcia</p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Jak wyglądają zajęcia</h2>
              <p className="mt-4 leading-relaxed text-slate-600">
                Każde zajęcia dopasowuję do wieku, umiejętności i potrzeb uczestnika. Pracujemy indywidualnie albo w
                małej grupie, maksymalnie do 6 osób.
              </p>
            </div>

            <ol className="lg:col-span-7 lg:col-start-6">
              {stages.map((s, i) => (
                <li key={s.title} className="grid grid-cols-[4.5rem_1fr] gap-4 border-t border-slate-200 py-7 first:border-t-0 first:pt-0">
                  <span className="text-5xl font-bold leading-none tabular-nums text-blue-200">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="text-xl font-semibold text-slate-900">{s.title}</h3>
                    <p className="mt-1 leading-relaxed text-slate-600">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="container grid grid-cols-2 gap-3 px-4 pb-16 md:grid-cols-3 md:gap-4 md:px-6 md:pb-24">
            {photos.map((ph, i) => (
              <div
                key={ph.src}
                className={`relative overflow-hidden rounded-lg bg-slate-100 ${i === 0 ? "col-span-2 aspect-[16/9] md:col-span-1 md:aspect-[4/5]" : "aspect-[4/5]"}`}
              >
                <Image src={ph.src} alt={ph.alt} fill className={`object-cover ${ph.position}`} sizes="(max-width: 768px) 50vw, 33vw" />
              </div>
            ))}
          </div>
        </section>

        {/* Instruktor */}
        <section id="instruktor" className="scroll-mt-20 bg-slate-50">
          <div className="container grid items-center gap-12 px-4 py-16 md:px-6 md:py-24 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-sm lg:mx-0">
              <div className="absolute -bottom-4 -right-4 h-full w-full rounded-lg bg-blue-700" aria-hidden="true" />
              <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-blue-50">
                <Image
                  src={instructor.image}
                  alt={instructor.name}
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 1024px) 100vw, 33vw"
                />
              </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <p className="text-sm font-medium uppercase tracking-[0.2em] text-blue-700">Instruktor</p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">{instructor.name}</h2>
              <blockquote className="mt-6 text-2xl font-medium leading-snug text-blue-800 sm:text-[1.7rem]">
                „Stawiam przede wszystkim na bezpieczeństwo, indywidualne podejście i przyjazną atmosferę.”
              </blockquote>
              <div className="mt-6 space-y-4 leading-relaxed text-slate-700">
                {instructor.bio.map((t) => (
                  <p key={t}>{t}</p>
                ))}
              </div>

              <h3 className="mt-10 text-sm font-semibold uppercase tracking-wide text-slate-500">Kwalifikacje</h3>
              <ul className="mt-3 grid gap-x-8 sm:grid-cols-2">
                {instructor.qualifications.map((q) => (
                  <li key={q} className="flex gap-3 border-t border-slate-200 py-3 text-slate-700">
                    <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-blue-700" aria-hidden="true" />
                    {q}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Cennik */}
        <section id="cennik" className="scroll-mt-20">
          <div className="container grid gap-10 px-4 py-16 md:px-6 md:py-24 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="text-sm font-medium uppercase tracking-[0.2em] text-blue-700">Cennik</p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Ile kosztują zajęcia</h2>
              <p className="mt-4 leading-relaxed text-slate-600">
                Ceny dotyczą jednych zajęć trwających 30 minut. Im więcej osób na zajęciach, tym niższa cena za osobę.
              </p>
              <p className="mt-8 text-slate-500">
                już od <span className="block text-6xl font-bold tracking-tight text-blue-700">50 zł</span> za osobę
              </p>
            </div>

            <div className="lg:col-span-7 lg:col-start-6">
              <div className="rounded-lg border border-slate-200 p-5 shadow-sm sm:p-8">
              <table className="w-full text-left">
                <caption className="sr-only">Cennik zajęć nauki pływania</caption>
                <thead>
                  <tr className="border-b-2 border-slate-900 text-sm text-slate-500">
                    <th scope="col" className="pb-3 font-medium">Forma zajęć</th>
                    <th scope="col" className="pb-3 font-medium">Liczba osób</th>
                    <th scope="col" className="pb-3 text-right font-medium">Cena</th>
                  </tr>
                </thead>
                <tbody>
                  {prices.map((p) => (
                    <tr key={p.name} className="border-b border-slate-200 last:border-b-0">
                      <th scope="row" className="py-5 text-lg font-semibold text-slate-900">{p.name}</th>
                      <td className="py-5 text-slate-600">{p.people}</td>
                      <td className="py-5 text-right">
                        <span className="text-2xl font-bold text-blue-700">{p.price}</span>
                        {p.perPerson && <span className="ml-1 text-sm text-slate-500">/ os.</span>}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              </div>

              <p className="mt-6 border-l-2 border-blue-700 pl-4 text-slate-700">
                Cena obejmuje zajęcia z instruktorem. <strong>Wejście na basen uczestnik opłaca we własnym zakresie.</strong>
              </p>
            </div>
          </div>
        </section>

        {/* Basen */}
        <section id="basen" className="scroll-mt-20 bg-slate-50">
          <div className="container grid items-center gap-10 px-4 py-16 md:px-6 md:py-24 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-sm font-medium uppercase tracking-[0.2em] text-blue-700">Gdzie</p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Gdzie odbywają się zajęcia</h2>
              <p className="mt-4 leading-relaxed text-slate-600">
                Zajęcia prowadzę na krytej pływalni w Praskim Kompleksie Sportu i Rekreacji na warszawskiej Pradze.
              </p>
            </div>

            <div className="lg:col-span-6 lg:col-start-7">
              <div className="flex gap-5 rounded-lg border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                <span className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-blue-700 text-white">
                  <MapPin className="h-6 w-6" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-2xl font-bold text-slate-900">{location.name}</p>
                  <p className="mt-1 text-slate-600">{location.venue}</p>
                  <p className="text-slate-600">
                    {location.street}, {location.city}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold">
                    <a
                      href={location.mapsHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-blue-700 hover:underline"
                    >
                      Pokaż na mapie
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                    <a
                      href={location.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-blue-700 hover:underline"
                    >
                      pksir.pl
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Zapisy */}
        <section id="zapisy" className="scroll-mt-20 bg-blue-800 text-white">
          <div className="container grid gap-10 px-4 py-16 md:px-6 md:py-24 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-sm font-medium uppercase tracking-[0.2em] text-blue-200">Zapisy</p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">Umów pierwsze zajęcia</h2>
              <p className="mt-4 max-w-md leading-relaxed text-blue-100">{outro}</p>
              <p className="mt-4 max-w-md leading-relaxed text-blue-100">
                Zadzwoń albo napisz, a ustalimy termin i formę zajęć.
              </p>
            </div>

            <div className="space-y-6 lg:col-span-6 lg:col-start-7">
              <a href={contact.phoneHref} className="group block border-b border-white/20 pb-6">
                <span className="flex items-center gap-2 text-sm text-blue-200">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Telefon
                </span>
                <span className="mt-1 block text-3xl font-bold group-hover:underline sm:text-4xl">{contact.phoneLabel}</span>
              </a>
              <a
                href={`mailto:${contact.email}?subject=${encodeURIComponent("Nauka pływania – zapis")}`}
                className="group block border-b border-white/20 pb-6"
              >
                <span className="flex items-center gap-2 text-sm text-blue-200">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  E-mail
                </span>
                <span className="mt-1 block break-all text-xl font-semibold group-hover:underline sm:text-2xl">
                  {contact.email}
                </span>
              </a>
              <div className="flex gap-6 text-sm text-blue-100">
                <a
                  href="https://www.facebook.com/profile.php?id=61574466772352"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-white"
                >
                  <Facebook className="h-4 w-4" aria-hidden="true" />
                  Facebook
                </a>
                <a
                  href="https://www.instagram.com/wave_makers_academy/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-white"
                >
                  <Instagram className="h-4 w-4" aria-hidden="true" />
                  Instagram
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 py-6">
        <div className="container flex flex-col items-center justify-between gap-2 px-4 text-sm text-slate-500 md:flex-row md:px-6">
          <p>© 2027 WaveMakers Sports Academy</p>
          <Link href="/" className="hover:text-blue-700">
            Obóz letni WaveMakers Summer Camp
          </Link>
        </div>
      </footer>
    </div>
  )
}
