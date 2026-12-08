import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import {
  ArrowLeft,
  Award,
  Check,
  Clock,
  Facebook,
  Instagram,
  Mail,
  Phone,
  ShieldCheck,
  Users,
  Waves,
} from "lucide-react"

export const metadata: Metadata = {
  title: "Nauka pływania – WaveMakers Sports Academy",
  description:
    "Nauka i doskonalenie pływania dla dzieci, młodzieży i dorosłych pod okiem doświadczonego instruktora WaveMakers.",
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
    title: "Oswojenie z wodą",
    text: "Spokojnie i bez stresu – budujemy zaufanie do wody, od pierwszych zanurzeń po swobodne unoszenie się na powierzchni.",
  },
  {
    title: "Podstawy pływania",
    text: "Oddychanie, praca nóg i rąk, pierwsze samodzielne metry. Solidne fundamenty, na których można budować dalej.",
  },
  {
    title: "Technika i pewność siebie",
    text: "Doskonalenie techniki pływania i rozwijanie pewności siebie w wodzie – dla dzieci i dorosłych, którzy już pływają.",
  },
]

const audiences = [
  { name: "Dzieci", text: "Zajęcia dopasowane do wieku i etapu rozwoju – nauka przez zabawę, w przyjaznej atmosferze." },
  { name: "Dorośli", text: "Nigdy nie jest za późno – nauka od podstaw albo praca nad techniką we własnym tempie." },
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
  { icon: Waves, label: "Wejście na basen", value: "Opłacane przez uczestnika we własnym zakresie" },
]

const packages = [
  { name: "Indywidualne", people: "1 osoba", price: "100 zł", unit: "za zajęcia", highlighted: false },
  { name: "Duet", people: "2 osoby", price: "70 zł", unit: "za osobę", highlighted: false },
  { name: "Trójka", people: "3 osoby", price: "60 zł", unit: "za osobę", highlighted: false },
  { name: "Grupa", people: "4–6 osób", price: "50 zł", unit: "za osobę", highlighted: false },
]

const contact = {
  phoneLabel: "602 323 099",
  phoneHref: "tel:+48602323099",
  email: "wavemakersacademy@gmail.com",
}

/* ------------------------------------------------------------------ */

function SectionHeading({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return (
    <div className="mx-auto mb-10 max-w-2xl text-center">
      <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">{eyebrow}</p>
      <h2 className="mt-2 text-3xl font-bold tracking-tight text-blue-900 sm:text-4xl">{title}</h2>
      {text && <p className="mt-3 text-gray-600">{text}</p>}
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
          <Link
            href="/"
            className="inline-flex items-center gap-1 text-sm font-medium text-blue-700 hover:text-blue-900"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Obóz letni
          </Link>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden bg-gradient-to-br from-blue-700 to-blue-900 text-white">
          <Image
            src="/images/zdjecia2026/oboz2026-05.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-20"
          />
          <div className="container relative px-4 py-20 md:px-6 md:py-28">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-sm font-medium">
                <Waves className="h-4 w-4" aria-hidden="true" />
                WaveMakers Sports Academy
              </span>
              <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">Nauka i doskonalenie pływania</h1>
              <p className="mt-4 text-lg text-blue-100">
                Indywidualne zajęcia dla dzieci i dorosłych – od oswojenia z wodą po doskonalenie techniki. Bezpiecznie,
                w przyjaznej atmosferze.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#kontakt"
                  className="inline-flex items-center justify-center rounded-md bg-white px-6 py-3 font-semibold text-blue-700 transition-colors hover:bg-blue-50"
                >
                  Zapisz się
                </a>
                <a
                  href="#cennik"
                  className="inline-flex items-center justify-center rounded-md border border-white/60 px-6 py-3 font-semibold text-white transition-colors hover:bg-white/10"
                >
                  Zobacz cennik
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Oferta */}
        <section id="oferta" className="scroll-mt-20 py-16 md:py-20">
          <div className="container px-4 md:px-6">
            <SectionHeading eyebrow="Oferta" title="Nauka i doskonalenie pływania" />
            <div className="mx-auto -mt-4 mb-10 max-w-2xl space-y-3 text-center text-gray-700">
              {intro.map((t) => (
                <p key={t}>{t}</p>
              ))}
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {focusAreas.map((c) => (
                <div key={c.title} className="rounded-xl border border-blue-100 bg-blue-50/50 p-6">
                  <div className="mb-4 inline-flex rounded-full bg-blue-600 p-2.5">
                    <Waves className="h-5 w-5 text-white" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-bold text-blue-900">{c.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-600">{c.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Dla kogo */}
        <section className="bg-blue-50 py-16 md:py-20">
          <div className="container px-4 md:px-6">
            <SectionHeading
              eyebrow="Dla kogo"
              title="Dla dzieci i dorosłych"
              text="Program zajęć dopasowujemy do wieku, umiejętności i potrzeb uczestnika."
            />
            <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
              {audiences.map((g) => (
                <div key={g.name} className="rounded-xl bg-white p-6 shadow-sm">
                  <h3 className="text-xl font-bold text-blue-900">{g.name}</h3>
                  <p className="mt-2 text-sm text-gray-600">{g.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Instruktor */}
        <section id="instruktor" className="scroll-mt-20 py-16 md:py-20">
          <div className="container px-4 md:px-6">
            <SectionHeading eyebrow="Instruktor" title="Kto prowadzi zajęcia" />
            <div className="mx-auto grid max-w-4xl overflow-hidden rounded-xl border border-blue-100 shadow-sm md:grid-cols-5">
              <div className="relative h-80 bg-blue-50 md:col-span-2 md:h-auto">
                <Image
                  src={instructor.image}
                  alt={instructor.name}
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 768px) 100vw, 40vw"
                />
              </div>
              <div className="p-6 md:col-span-3 md:p-8">
                <h3 className="text-2xl font-bold text-blue-900">{instructor.name}</h3>
                <p className="text-blue-600">{instructor.role}</p>
                <div className="mt-4 space-y-3 text-sm leading-relaxed text-gray-700">
                  {instructor.bio.map((t) => (
                    <p key={t}>{t}</p>
                  ))}
                </div>
                <h4 className="mt-6 flex items-center gap-2 font-semibold text-blue-900">
                  <Award className="h-4 w-4 text-blue-600" aria-hidden="true" />
                  Kwalifikacje
                </h4>
                <ul className="mt-3 space-y-2">
                  {instructor.qualifications.map((q) => (
                    <li key={q} className="flex items-start gap-2 text-sm text-gray-700">
                      <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-blue-600" aria-hidden="true" />
                      {q}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Miejsce i organizacja */}
        <section className="bg-blue-50 py-16 md:py-20">
          <div className="container px-4 md:px-6">
            <SectionHeading eyebrow="Organizacja" title="Jak wyglądają zajęcia" />
            <div className="mx-auto grid max-w-5xl gap-4 md:grid-cols-3">
              {organization.map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-center gap-4 rounded-xl bg-white p-5 shadow-sm">
                  <div className="rounded-full bg-blue-100 p-3">
                    <Icon className="h-5 w-5 text-blue-700" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">{label}</p>
                    <p className="font-semibold text-blue-900">{value}</p>
                  </div>
                </div>
              ))}
            </div>
            <p className="mx-auto mt-6 flex max-w-5xl items-center justify-center gap-2 text-center text-sm text-gray-600">
              <ShieldCheck className="h-4 w-4 text-blue-600" aria-hidden="true" />
              Zajęcia prowadzi instruktor z uprawnieniami ratownika wodnego.
            </p>
          </div>
        </section>

        {/* Cennik */}
        <section id="cennik" className="scroll-mt-20 py-16 md:py-20">
          <div className="container px-4 md:px-6">
            <SectionHeading eyebrow="Cennik" title="Cennik zajęć" text="Ceny za jedne zajęcia trwające 30 minut." />
            <div className="mx-auto grid max-w-5xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {packages.map((p) => (
                <div key={p.name} className="flex flex-col rounded-xl border border-blue-100 p-6 text-center shadow-sm">
                  <h3 className="text-lg font-bold text-blue-900">{p.name}</h3>
                  <p className="text-sm text-gray-500">{p.people}</p>
                  <p className="mt-4 text-4xl font-bold text-blue-700">{p.price}</p>
                  <p className="text-sm text-gray-500">{p.unit}</p>
                  <a
                    href="#kontakt"
                    className="mt-6 inline-flex items-center justify-center rounded-md border border-blue-600 px-4 py-2.5 text-sm font-semibold text-blue-700 transition-colors hover:bg-blue-50"
                  >
                    Zapisz się
                  </a>
                </div>
              ))}
            </div>
            <p className="mx-auto mt-6 max-w-5xl text-center text-sm text-gray-500">
              * Cena obejmuje zajęcia z instruktorem. Wejście na basen uczestnik opłaca we własnym zakresie.
            </p>
          </div>
        </section>

        {/* Kontakt i zapisy */}
        <section id="kontakt" className="scroll-mt-20 bg-gradient-to-br from-blue-700 to-blue-900 py-16 text-white md:py-20">
          <div className="container px-4 md:px-6">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Kontakt i zapisy</h2>
              <p className="mt-3 text-blue-100">
                Zadzwoń lub napisz – ustalimy termin i formę zajęć dopasowaną do Ciebie lub Twojego dziecka.
              </p>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <a
                  href={contact.phoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-white px-6 py-3 font-semibold text-blue-700 transition-colors hover:bg-blue-50"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  {contact.phoneLabel}
                </a>
                <a
                  href={`mailto:${contact.email}?subject=${encodeURIComponent("Nauka pływania – zapis")}`}
                  className="inline-flex items-center justify-center gap-2 rounded-md border border-white/60 px-6 py-3 font-semibold transition-colors hover:bg-white/10"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  {contact.email}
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
          </div>
        </section>
      </main>

      <footer className="border-t border-blue-100 py-6">
        <div className="container flex flex-col items-center justify-between gap-2 px-4 text-sm text-gray-600 md:flex-row md:px-6">
          <p>© 2027 WaveMakers Sports Academy. Wszystkie prawa zastrzeżone.</p>
          <Link href="/" className="text-blue-700 hover:underline">
            Obóz letni WaveMakers Summer Camp
          </Link>
        </div>
      </footer>
    </div>
  )
}
