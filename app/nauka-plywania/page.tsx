import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, ArrowRight, Facebook, Instagram, Mail, Phone } from "lucide-react"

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
    "Podczas zajęć stawiam przede wszystkim na bezpieczeństwo, indywidualne podejście i przyjazną atmosferę.",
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
        <section className="container grid items-center gap-10 px-4 py-14 md:px-6 md:py-20 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="text-sm font-medium text-blue-700">WaveMakers · Nauka pływania</p>
            <h1 className="mt-4 text-4xl font-bold leading-[1.1] tracking-tight text-slate-900 sm:text-5xl">
              Nauka i doskonalenie pływania dla dzieci i dorosłych
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-slate-600">{intro}</p>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <a
                href={contact.phoneHref}
                className="inline-flex items-center gap-2 rounded-md bg-blue-700 px-5 py-3 font-semibold text-white hover:bg-blue-800"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Zadzwoń: {contact.phoneLabel}
              </a>
              <a href="#cennik" className="inline-flex items-center gap-1.5 font-medium text-blue-700 hover:underline">
                Zobacz cennik
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <p className="mt-10 text-sm text-slate-500">
              Zajęcia trwają 30 minut <span className="mx-2 text-slate-300">|</span> od 1 do 6 osób
              <span className="mx-2 text-slate-300">|</span> od 50 zł za osobę
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-slate-100">
              <Image
                src="/images/zdjecia2026/oboz2026-02.jpg"
                alt="Uczestnicy zajęć WaveMakers na wodzie"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </section>

        {/* Zajęcia */}
        <section id="zajecia" className="scroll-mt-20 border-t border-slate-200">
          <div className="container grid gap-10 px-4 py-16 md:px-6 md:py-20 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="text-3xl font-bold tracking-tight text-slate-900">Jak wyglądają zajęcia</h2>
              <p className="mt-4 leading-relaxed text-slate-600">
                Każde zajęcia dopasowuję do wieku, umiejętności i potrzeb uczestnika. Pracujemy indywidualnie albo w
                małej grupie, maksymalnie do 6 osób.
              </p>
            </div>

            <ol className="lg:col-span-7 lg:col-start-6">
              {stages.map((s, i) => (
                <li key={s.title} className="grid grid-cols-[3rem_1fr] gap-4 border-t border-slate-200 py-6 first:border-t-0 first:pt-0">
                  <span className="text-sm font-semibold tabular-nums text-blue-700">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900">{s.title}</h3>
                    <p className="mt-1 leading-relaxed text-slate-600">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Instruktor */}
        <section id="instruktor" className="scroll-mt-20 bg-slate-50">
          <div className="container grid items-start gap-10 px-4 py-16 md:px-6 md:py-20 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="relative aspect-[4/5] max-w-sm overflow-hidden rounded-lg bg-blue-50">
                <Image
                  src={instructor.image}
                  alt={instructor.name}
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 1024px) 100vw, 33vw"
                />
              </div>
            </div>

            <div className="lg:col-span-7 lg:col-start-6">
              <p className="text-sm font-medium text-blue-700">Instruktor</p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">{instructor.name}</h2>
              <div className="mt-6 space-y-4 text-lg leading-relaxed text-slate-700">
                {instructor.bio.map((t) => (
                  <p key={t}>{t}</p>
                ))}
              </div>

              <h3 className="mt-10 text-sm font-semibold uppercase tracking-wide text-slate-500">Kwalifikacje</h3>
              <ul className="mt-3 divide-y divide-slate-200 border-y border-slate-200">
                {instructor.qualifications.map((q) => (
                  <li key={q} className="py-3 text-slate-700">
                    {q}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Cennik */}
        <section id="cennik" className="scroll-mt-20">
          <div className="container grid gap-10 px-4 py-16 md:px-6 md:py-20 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="text-3xl font-bold tracking-tight text-slate-900">Cennik</h2>
              <p className="mt-4 leading-relaxed text-slate-600">
                Ceny dotyczą jednych zajęć trwających 30 minut. Im więcej osób na zajęciach, tym niższa cena za osobę.
              </p>
            </div>

            <div className="lg:col-span-7 lg:col-start-6">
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
                    <tr key={p.name} className="border-b border-slate-200">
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

              <p className="mt-6 border-l-2 border-blue-700 pl-4 text-slate-700">
                Cena obejmuje zajęcia z instruktorem. Wejście na basen uczestnik opłaca we własnym zakresie.
              </p>
            </div>
          </div>
        </section>

        {/* Zapisy */}
        <section id="zapisy" className="scroll-mt-20 bg-blue-800 text-white">
          <div className="container grid gap-10 px-4 py-16 md:px-6 md:py-20 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="text-3xl font-bold tracking-tight">Zapisy</h2>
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
