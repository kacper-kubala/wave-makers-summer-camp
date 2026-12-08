import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import {
  ArrowLeft,
  Award,
  Check,
  Clock,
  Droplets,
  Facebook,
  Info,
  Instagram,
  Mail,
  Phone,
  ShieldCheck,
  Smile,
  Ticket,
  TrendingUp,
  User,
  Users,
  Waves,
} from "lucide-react"

export const metadata: Metadata = {
  title: "Nauka pływania – WaveMakers Sports Academy",
  description:
    "Indywidualne zajęcia nauki i doskonalenia pływania dla dzieci i dorosłych z instruktorem WaveMakers. Zajęcia 30 min, od 50 zł/os.",
}

/* ------------------------------------------------------------------
 * DANE PODSTRONY (treści od Patryka) – tu zmienia się opisy i ceny.
 * ------------------------------------------------------------------ */

const intro = [
  "Oferujemy indywidualne zajęcia nauki i doskonalenia pływania dla dzieci i dorosłych, dostosowane do wieku, umiejętności oraz potrzeb uczestnika.",
  "Niezależnie od tego, czy dopiero zaczynasz swoją przygodę z pływaniem, czy chcesz poprawić swoje umiejętności – zapraszam na zajęcia z WaveMakers!",
]

const focusAreas = [
  {
    icon: Droplets,
    title: "Oswojenie z wodą",
    text: "Spokojnie i bez stresu – budujemy zaufanie do wody, od pierwszych zanurzeń po swobodne unoszenie się na powierzchni.",
  },
  {
    icon: Waves,
    title: "Podstawy pływania",
    text: "Oddychanie, praca nóg i rąk, pierwsze samodzielne metry. Solidne fundamenty, na których można budować dalej.",
  },
  {
    icon: TrendingUp,
    title: "Technika i pewność siebie",
    text: "Doskonalenie techniki pływania i rozwijanie pewności siebie w wodzie – dla dzieci i dorosłych, którzy już pływają.",
  },
]

const audiences = [
  {
    name: "Dzieci",
    icon: Smile,
    text: "Zajęcia dopasowane do wieku i etapu rozwoju – nauka przez zabawę, w przyjaznej atmosferze.",
    points: ["Oswojenie z wodą bez stresu", "Nauka przez zabawę", "Budowanie pewności siebie"],
  },
  {
    name: "Dorośli",
    icon: User,
    text: "Nigdy nie jest za późno – nauka od podstaw albo praca nad techniką we własnym tempie.",
    points: ["Nauka od podstaw w każdym wieku", "Doskonalenie techniki", "Własne tempo i cele"],
  },
]

const heroStats = [
  { value: "7 lat", label: "doświadczenia" },
  { value: "30 min", label: "jedne zajęcia" },
  { value: "1–6", label: "osób na zajęciach" },
]

const instructor = {
  name: "Patryk Wachowiec",
  role: "Instruktor pływania z 7-letnim doświadczeniem",
  image: "/images/instructors/patryk-wachowiec.jpg",
  bio: [
    "Jestem instruktorem pływania z 7-letnim doświadczeniem. Na co dzień pracuję również jako nauczyciel wychowania fizycznego oraz organizator obozów sportowo-rekreacyjnych dla dzieci.",
    "Podczas zajęć stawiam przede wszystkim na bezpieczeństwo, indywidualne podejście i przyjazną atmosferę. Pomagam oswoić się z wodą, zdobyć podstawowe umiejętności pływackie oraz doskonalić technikę i rozwijać pewność siebie w wodzie.",
  ],
  qualifications: [
    "Instruktor pływania – 7 lat doświadczenia",
    "Certyfikowany ratownik wodny",
    "Nauczyciel wychowania fizycznego (AWF Warszawa)",
    "Organizator obozów sportowo-rekreacyjnych WaveMakers",
  ],
}

const organization = [
  { icon: Clock, label: "Czas trwania zajęć", value: "30 minut" },
  { icon: Users, label: "Forma zajęć", value: "Indywidualnie lub w grupie do 6 osób" },
  { icon: Ticket, label: "Wejście na basen", value: "Opłacane przez uczestnika we własnym zakresie" },
]

const packages = [
  { name: "Indywidualne", people: "1 osoba", icons: 1, price: "100 zł", unit: "za zajęcia", badge: "" },
  { name: "Duet", people: "2 osoby", icons: 2, price: "70 zł", unit: "za osobę", badge: "" },
  { name: "Trójka", people: "3 osoby", icons: 3, price: "60 zł", unit: "za osobę", badge: "" },
  { name: "Grupa", people: "4–6 osób", icons: 4, price: "50 zł", unit: "za osobę", badge: "Najniższa cena za osobę" },
]

const contact = {
  phoneLabel: "602 323 099",
  phoneHref: "tel:+48602323099",
  email: "wavemakersacademy@gmail.com",
}

/* ------------------------------------------------------------------ */

/** Fala oddzielająca sekcje – kolor wypełnienia = kolor sekcji poniżej */
function WaveDivider({ className = "", fill }: { className?: string; fill: string }) {
  return (
    <svg
      className={`block h-12 w-full md:h-20 ${className}`}
      viewBox="0 0 1440 80"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M0,40 C180,80 360,0 540,30 C720,60 900,10 1080,30 C1260,50 1350,40 1440,30 L1440,80 L0,80 Z"
        fill={fill}
      />
    </svg>
  )
}

function SectionHeading({ eyebrow, title, text, light = false }: { eyebrow: string; title: string; text?: string; light?: boolean }) {
  return (
    <div className="mx-auto mb-12 max-w-2xl text-center">
      <span
        className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wider ${
          light ? "bg-white/15 text-blue-100" : "bg-blue-100 text-blue-700"
        }`}
      >
        <Waves className="h-3.5 w-3.5" aria-hidden="true" />
        {eyebrow}
      </span>
      <h2 className={`mt-3 text-3xl font-bold tracking-tight sm:text-4xl ${light ? "text-white" : "text-blue-900"}`}>{title}</h2>
      {text && <p className={`mt-3 ${light ? "text-blue-100" : "text-gray-600"}`}>{text}</p>}
    </div>
  )
}

export default function SwimmingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-blue-100 bg-white/90 backdrop-blur">
        <div className="container flex items-center justify-between px-4 py-3 md:px-6">
          <Link href="/" className="relative h-10 w-40" aria-label="WaveMakers – strona główna">
            <Image src="/images/logo-color.png" alt="WaveMakers Logo" fill className="object-contain" sizes="160px" priority />
          </Link>
          <nav className="hidden items-center gap-6 text-sm font-medium text-blue-700 md:flex" aria-label="Nawigacja podstrony">
            <a href="#oferta" className="hover:text-blue-900">Oferta</a>
            <a href="#instruktor" className="hover:text-blue-900">Instruktor</a>
            <a href="#cennik" className="hover:text-blue-900">Cennik</a>
            <a href="#kontakt" className="hover:text-blue-900">Kontakt</a>
          </nav>
          <Link href="/" className="inline-flex items-center gap-1 text-sm font-medium text-blue-700 hover:text-blue-900">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Obóz letni
          </Link>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden bg-gradient-to-b from-blue-700 to-blue-900 text-white">
          <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-white/5" aria-hidden="true" />
          <div className="pointer-events-none absolute -bottom-40 -left-24 h-[28rem] w-[28rem] rounded-full bg-white/5" aria-hidden="true" />

          <div className="container relative grid items-center gap-12 px-4 pb-10 pt-16 md:px-6 md:pt-24 lg:grid-cols-2">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-sm font-medium">
                <Waves className="h-4 w-4" aria-hidden="true" />
                WaveMakers Sports Academy
              </span>
              <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                Nauka i doskonalenie <span className="text-blue-200">pływania</span>
              </h1>
              <p className="mt-5 max-w-xl text-lg text-blue-100">
                Indywidualne zajęcia dla dzieci i dorosłych – od oswojenia z wodą po doskonalenie techniki. Bezpiecznie,
                w przyjaznej atmosferze.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#kontakt"
                  className="inline-flex items-center justify-center rounded-md bg-white px-6 py-3 font-semibold text-blue-700 shadow-lg shadow-blue-900/20 transition-colors hover:bg-blue-50"
                >
                  Zapisz się na zajęcia
                </a>
                <a
                  href="#cennik"
                  className="inline-flex items-center justify-center rounded-md border border-white/60 px-6 py-3 font-semibold text-white transition-colors hover:bg-white/10"
                >
                  Zobacz cennik
                </a>
              </div>

              <dl className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-white/20 pt-6">
                {heroStats.map((s) => (
                  <div key={s.label}>
                    <dt className="sr-only">{s.label}</dt>
                    <dd className="text-2xl font-bold sm:text-3xl">{s.value}</dd>
                    <dd className="text-sm text-blue-200">{s.label}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="relative mx-auto w-full max-w-lg">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-2xl ring-4 ring-white/20">
                <Image
                  src="/images/zdjecia2026/oboz2026-05.jpg"
                  alt="Zajęcia na wodzie z WaveMakers"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-5 -left-3 flex items-center gap-3 rounded-xl bg-white px-4 py-3 text-blue-900 shadow-xl sm:-left-6">
                <div className="rounded-full bg-blue-100 p-2">
                  <ShieldCheck className="h-5 w-5 text-blue-700" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-sm font-bold">Ratownik wodny</p>
                  <p className="text-xs text-gray-500">bezpieczeństwo przede wszystkim</p>
                </div>
              </div>
              <div className="absolute -right-3 -top-4 rounded-xl bg-white px-4 py-3 text-center text-blue-900 shadow-xl sm:-right-5">
                <p className="text-xs text-gray-500">już od</p>
                <p className="text-xl font-bold text-blue-700">50 zł</p>
                <p className="text-xs text-gray-500">za osobę</p>
              </div>
            </div>
          </div>
          <WaveDivider fill="#ffffff" className="mt-8" />
        </section>

        {/* Oferta */}
        <section id="oferta" className="scroll-mt-20 pb-20 pt-10 md:pt-14">
          <div className="container px-4 md:px-6">
            <SectionHeading eyebrow="Oferta" title="Krok po kroku do pewności w wodzie" />
            <div className="mx-auto -mt-6 mb-12 max-w-2xl space-y-3 text-center text-gray-700">
              {intro.map((t) => (
                <p key={t}>{t}</p>
              ))}
            </div>
            <div className="relative grid gap-6 md:grid-cols-3">
              <div className="pointer-events-none absolute left-[16%] right-[16%] top-10 hidden h-0.5 bg-gradient-to-r from-blue-200 via-blue-400 to-blue-200 md:block" aria-hidden="true" />
              {focusAreas.map((c, i) => {
                const Icon = c.icon
                return (
                  <div
                    key={c.title}
                    className="relative rounded-2xl border border-blue-100 bg-white p-6 pt-8 text-center shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
                  >
                    <div className="relative mx-auto -mt-2 mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-blue-700 shadow-lg shadow-blue-600/30">
                      <Icon className="h-7 w-7 text-white" aria-hidden="true" />
                      <span className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full bg-white text-xs font-bold text-blue-700 shadow ring-1 ring-blue-100">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-blue-900">{c.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-gray-600">{c.text}</p>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Dla kogo */}
        <section className="bg-blue-50">
          <WaveDivider fill="#eff6ff" className="bg-white" />
          <div className="container px-4 py-14 md:px-6">
            <SectionHeading
              eyebrow="Dla kogo"
              title="Dla dzieci i dorosłych"
              text="Program zajęć dopasowujemy do wieku, umiejętności i potrzeb uczestnika."
            />
            <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
              {audiences.map((g, i) => {
                const Icon = g.icon
                const dark = i === 0
                return (
                  <div
                    key={g.name}
                    className={`rounded-2xl p-8 shadow-sm ${
                      dark ? "bg-gradient-to-br from-blue-600 to-blue-800 text-white" : "border border-blue-100 bg-white"
                    }`}
                  >
                    <div className={`inline-flex rounded-xl p-3 ${dark ? "bg-white/15" : "bg-blue-100"}`}>
                      <Icon className={`h-6 w-6 ${dark ? "text-white" : "text-blue-700"}`} aria-hidden="true" />
                    </div>
                    <h3 className={`mt-4 text-2xl font-bold ${dark ? "text-white" : "text-blue-900"}`}>{g.name}</h3>
                    <p className={`mt-2 text-sm ${dark ? "text-blue-100" : "text-gray-600"}`}>{g.text}</p>
                    <ul className="mt-5 space-y-2">
                      {g.points.map((pt) => (
                        <li key={pt} className="flex items-center gap-2 text-sm font-medium">
                          <span className={`rounded-full p-0.5 ${dark ? "bg-white/20" : "bg-blue-100"}`}>
                            <Check className={`h-3.5 w-3.5 ${dark ? "text-white" : "text-blue-700"}`} aria-hidden="true" />
                          </span>
                          <span className={dark ? "text-white" : "text-gray-700"}>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )
              })}
            </div>
          </div>
          <WaveDivider fill="#ffffff" />
        </section>

        {/* Instruktor */}
        <section id="instruktor" className="scroll-mt-20 py-16 md:py-20">
          <div className="container px-4 md:px-6">
            <SectionHeading eyebrow="Instruktor" title="Kto prowadzi zajęcia" />
            <div className="mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-5">
              <div className="relative mx-auto w-full max-w-sm md:col-span-2">
                <div className="absolute -inset-3 rotate-3 rounded-3xl bg-gradient-to-br from-blue-200 to-blue-400" aria-hidden="true" />
                <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-blue-50 shadow-xl">
                  <Image
                    src={instructor.image}
                    alt={instructor.name}
                    fill
                    className="object-cover object-top"
                    sizes="(max-width: 768px) 100vw, 40vw"
                  />
                </div>
                <div className="absolute -bottom-5 right-4 rounded-xl bg-blue-700 px-4 py-3 text-center text-white shadow-xl">
                  <p className="text-2xl font-bold leading-none">7 lat</p>
                  <p className="mt-1 text-xs text-blue-100">doświadczenia</p>
                </div>
              </div>

              <div className="md:col-span-3">
                <h3 className="text-3xl font-bold text-blue-900">{instructor.name}</h3>
                <p className="mt-1 font-medium text-blue-600">{instructor.role}</p>
                <div className="mt-5 space-y-3 border-l-4 border-blue-200 pl-5 leading-relaxed text-gray-700">
                  {instructor.bio.map((t) => (
                    <p key={t}>{t}</p>
                  ))}
                </div>
                <h4 className="mt-8 flex items-center gap-2 font-semibold text-blue-900">
                  <Award className="h-5 w-5 text-blue-600" aria-hidden="true" />
                  Kwalifikacje
                </h4>
                <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                  {instructor.qualifications.map((q) => (
                    <li key={q} className="flex items-start gap-2 rounded-lg bg-blue-50 px-3 py-2 text-sm text-gray-700">
                      <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-blue-600" aria-hidden="true" />
                      {q}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Organizacja */}
        <section className="bg-blue-50">
          <WaveDivider fill="#eff6ff" className="bg-white" />
          <div className="container px-4 py-14 md:px-6">
            <SectionHeading eyebrow="Organizacja" title="Jak wyglądają zajęcia" />
            <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-3">
              {organization.map(({ icon: Icon, label, value }) => (
                <div key={label} className="rounded-2xl bg-white p-6 text-center shadow-sm">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-blue-700 shadow-lg shadow-blue-600/30">
                    <Icon className="h-6 w-6 text-white" aria-hidden="true" />
                  </div>
                  <p className="mt-4 text-sm font-medium uppercase tracking-wide text-gray-500">{label}</p>
                  <p className="mt-1 text-lg font-bold text-blue-900">{value}</p>
                </div>
              ))}
            </div>
            <p className="mx-auto mt-8 flex max-w-5xl items-center justify-center gap-2 text-center text-sm text-gray-600">
              <ShieldCheck className="h-4 w-4 text-blue-600" aria-hidden="true" />
              Zajęcia prowadzi instruktor z uprawnieniami ratownika wodnego.
            </p>
          </div>
          <WaveDivider fill="#ffffff" />
        </section>

        {/* Cennik */}
        <section id="cennik" className="scroll-mt-20 py-16 md:py-20">
          <div className="container px-4 md:px-6">
            <SectionHeading eyebrow="Cennik" title="Cennik zajęć" text="Ceny za jedne zajęcia trwające 30 minut. Im więcej osób, tym taniej." />
            <div className="mx-auto grid max-w-5xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {packages.map((p) => (
                <div
                  key={p.name}
                  className={`relative flex flex-col rounded-2xl p-6 text-center transition-all hover:-translate-y-1 ${
                    p.badge
                      ? "bg-gradient-to-br from-blue-600 to-blue-800 text-white shadow-xl shadow-blue-600/30"
                      : "border border-blue-100 bg-white shadow-sm hover:shadow-lg"
                  }`}
                >
                  {p.badge && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-white px-3 py-1 text-xs font-semibold text-blue-700 shadow ring-1 ring-blue-100">
                      {p.badge}
                    </span>
                  )}
                  <div className="flex justify-center gap-0.5" aria-hidden="true">
                    {Array.from({ length: p.icons }).map((_, i) => (
                      <User key={i} className={`h-5 w-5 ${p.badge ? "text-blue-200" : "text-blue-500"}`} />
                    ))}
                    {p.icons === 4 && <span className={`ml-0.5 text-sm font-semibold ${p.badge ? "text-blue-200" : "text-blue-500"}`}>+</span>}
                  </div>
                  <h3 className={`mt-3 text-lg font-bold ${p.badge ? "text-white" : "text-blue-900"}`}>{p.name}</h3>
                  <p className={`text-sm ${p.badge ? "text-blue-100" : "text-gray-500"}`}>{p.people}</p>
                  <p className={`mt-5 text-4xl font-bold ${p.badge ? "text-white" : "text-blue-700"}`}>{p.price}</p>
                  <p className={`text-sm ${p.badge ? "text-blue-100" : "text-gray-500"}`}>{p.unit}</p>
                  <a
                    href="#kontakt"
                    className={`mt-6 inline-flex items-center justify-center rounded-md px-4 py-2.5 text-sm font-semibold transition-colors ${
                      p.badge ? "bg-white text-blue-700 hover:bg-blue-50" : "border border-blue-600 text-blue-700 hover:bg-blue-50"
                    }`}
                  >
                    Zapisz się
                  </a>
                </div>
              ))}
            </div>
            <div className="mx-auto mt-8 flex max-w-3xl items-start gap-3 rounded-xl border border-blue-100 bg-blue-50 p-4 text-sm text-gray-700">
              <Info className="mt-0.5 h-5 w-5 flex-shrink-0 text-blue-600" aria-hidden="true" />
              <p>
                Cena obejmuje zajęcia z instruktorem. <strong>Wejście na basen uczestnik opłaca we własnym zakresie.</strong>
              </p>
            </div>
          </div>
        </section>

        {/* Kontakt i zapisy */}
        <section id="kontakt" className="scroll-mt-20 relative overflow-hidden bg-gradient-to-b from-blue-700 to-blue-900 text-white">
          <WaveDivider fill="#1d4ed8" className="bg-white" />
          <div className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-white/5" aria-hidden="true" />
          <div className="container relative px-4 py-14 md:px-6 md:pb-20">
            <SectionHeading
              light
              eyebrow="Zapisy"
              title="Kontakt i zapisy"
              text="Zadzwoń lub napisz – ustalimy termin i formę zajęć dopasowaną do Ciebie lub Twojego dziecka."
            />
            <div className="mx-auto grid max-w-3xl gap-4 sm:grid-cols-2">
              <a
                href={contact.phoneHref}
                className="group flex items-center gap-4 rounded-2xl bg-white p-5 text-blue-900 shadow-xl transition-transform hover:-translate-y-1"
              >
                <div className="rounded-xl bg-blue-600 p-3 transition-colors group-hover:bg-blue-700">
                  <Phone className="h-6 w-6 text-white" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Zadzwoń</p>
                  <p className="text-lg font-bold">{contact.phoneLabel}</p>
                </div>
              </a>
              <a
                href={`mailto:${contact.email}?subject=${encodeURIComponent("Nauka pływania – zapis")}`}
                className="group flex items-center gap-4 rounded-2xl bg-white/10 p-5 ring-1 ring-white/30 backdrop-blur transition-transform hover:-translate-y-1"
              >
                <div className="rounded-xl bg-white/20 p-3">
                  <Mail className="h-6 w-6 text-white" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm text-blue-100">Napisz</p>
                  <p className="truncate font-bold">{contact.email}</p>
                </div>
              </a>
            </div>
            <div className="mt-8 flex justify-center gap-4">
              <a
                href="https://www.facebook.com/profile.php?id=61574466772352"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-white/15 p-3 transition-colors hover:bg-white/25"
                aria-label="Facebook WaveMakers"
              >
                <Facebook className="h-5 w-5" aria-hidden="true" />
              </a>
              <a
                href="https://www.instagram.com/wave_makers_academy/"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-white/15 p-3 transition-colors hover:bg-white/25"
                aria-label="Instagram WaveMakers"
              >
                <Instagram className="h-5 w-5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-blue-950 py-6 text-blue-200">
        <div className="container flex flex-col items-center justify-between gap-2 px-4 text-sm md:flex-row md:px-6">
          <p>© 2027 WaveMakers Sports Academy. Wszystkie prawa zastrzeżone.</p>
          <Link href="/" className="text-white hover:underline">
            Obóz letni WaveMakers Summer Camp
          </Link>
        </div>
      </footer>
    </div>
  )
}
