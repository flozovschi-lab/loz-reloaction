
import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Check, Globe2, Phone, Mail, MapPin, Shield, Car, FileText, Home, Landmark, HeartPulse, Plane, Languages, ChevronRight, BadgeCheck, MessageSquare } from "lucide-react";
import { Button } from "./components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./components/ui/card";
import { Input } from "./components/ui/input";
import { Textarea } from "./components/ui/textarea";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./components/ui/accordion";
import { Badge } from "./components/ui/badge";
import { Separator } from "./components/ui/separator";

const nav = [
  { label: "Services", href: "#services" },
  { label: "Packages", href: "#packages" },
  { label: "About", href: "#about" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

const services = [
  { icon: FileText, title: "Residency & Permits", desc: "Temporary/long‑term residence permits, work permits, study grounds, family reunification, and extension handling." },
  { icon: Landmark, title: "Company Setup", desc: "SRL/ÎI registration, VAT/Customs EORI, legal address, accounting onboarding, and bank account assistance." },
  { icon: Home, title: "Housing Search", desc: "Short‑ and long‑term rentals, vetted landlords, contract negotiation, and utility setup (Gas/Union Fenosa, Apa‑Canal)." },
  { icon: HeartPulse, title: "Healthcare & Insurance", desc: "CNAM public insurance, private plans, clinic onboarding, family doctors, and translations at appointments." },
  { icon: Car, title: "Vehicles & Customs", desc: "Car import, customs brokerage, RAR/ITV (I.T.P.), MD plates, driving license exchange guidance." },
  { icon: Languages, title: "Language & Integration", desc: "Romanian/Russian lessons, cultural onboarding, SIM & banking, school admissions, and community events." },
  { icon: Shield, title: "Compliance & Legal", desc: "Apostilles, sworn translations, notarization, lease registration, and due‑diligence for employers." },
  { icon: Plane, title: "VIP Arrival & Settling‑In", desc: "Airport pickup, temporary stay, concierge errands, and city orientation tours in Chișinău." },
];

const packages = [
  {
    name: "Starter",
    tagline: "For digital nomads & students",
    price: "€590",
    features: [
      "Arrival concierge + SIM setup",
      "Bank account + utility setup",
      "Address registration guidance",
      "One immigration consultation",
      "Neighborhood tour (2 hrs)",
    ],
    cta: "Get Starter",
  },
  {
    name: "Resident",
    tagline: "Best for longer stays",
    price: "€1,290",
    featured: true,
    features: [
      "All Starter inclusions",
      "Temporary residence permit filing",
      "Housing search (up to 6 viewings)",
      "Sworn translations (3 docs)",
      "Driving license exchange guidance",
    ],
    cta: "Choose Resident",
  },
  {
    name: "Business",
    tagline: "Entrepreneurs & teams",
    price: "Custom",
    features: [
      "SRL registration + bank intro",
      "Accounting onboarding",
      "Work permits & invites",
      "Office scouting",
      "HR relocation for staff",
    ],
    cta: "Talk to Sales",
  },
];

const testimonials = [
  {
    name: "Daniel R.", role: "Software Engineer, Germany",
    quote:
      "Residency renewal and apartment search were seamless. Their translator was a life‑saver at the notary!",
  },
  {
    name: "Aiko S.", role: "Student, Japan",
    quote:
      "They handled my CNAM insurance and university docs in one week. Smooth arrival and kind support.",
  },
  {
    name: "Marco P.", role: "Founder, Italy",
    quote:
      "Registered my SRL, opened a bank account, and found an office within 10 days. Highly recommended.",
  },
];

function Stat({ label, value }) {
  return (
    <div className="text-center">
      <div className="text-3xl font-bold tracking-tight">{value}</div>
      <div className="text-sm text-gray-500 mt-1">{label}</div>
    </div>
  );
}

const languages = [
  { code: "en", label: "EN" },
  { code: "ro", label: "RO" },
  { code: "ru", label: "RU" },
];

export default function App() {
  const [lang, setLang] = useState("en");
  const [submitted, setSubmitted] = useState(false);

  const t = useMemo(() => {
    // Minimal translation dictionary (extend as needed)
    const d = {
      en: {
        heroTitle: "Relocation to Moldova, Simplified.",
        heroSubtitle:
          "Residency, housing, bank accounts, vehicles, and company setup — handled by a local expert team.",
        ctaPrimary: "Get a free consult",
        ctaSecondary: "See services",
        trust1: "Avg. permit timeline",
        trust2: "Client satisfaction",
        trust3: "Languages supported",
        services: "Services",
        packages: "Packages",
        about: "Why choose us",
        faq: "FAQ",
        contact: "Contact",
        formTitle: "Tell us about your move",
        name: "Full name",
        email: "Email",
        phone: "Phone (WhatsApp)",
        message: "What do you need help with?",
        send: "Send inquiry",
        sent: "Thanks! We’ll get back within 24 hours.",
      },
      ro: {
        heroTitle: "Relocare în Moldova, simplificat.",
        heroSubtitle:
          "Permise de ședere, locuințe, conturi bancare, vehicule și deschiderea companiei — gestionate de echipa noastră locală.",
        ctaPrimary: "Consultanță gratuită",
        ctaSecondary: "Vezi serviciile",
        trust1: "Timp mediu pentru permis",
        trust2: "Satisfacția clienților",
        trust3: "Limbi acoperite",
        services: "Servicii",
        packages: "Pachete",
        about: "De ce noi",
        faq: "Întrebări",
        contact: "Contact",
        formTitle: "Spune‑ne despre mutarea ta",
        name: "Nume complet",
        email: "Email",
        phone: "Telefon (WhatsApp)",
        message: "Cu ce te putem ajuta?",
        send: "Trimite cererea",
        sent: "Mulțumim! Revenim în 24 de ore.",
      },
      ru: {
        heroTitle: "Переезд в Молдову без хлопот.",
        heroSubtitle:
          "ВНЖ, жильё, банковские счета, автомобили и открытие компании — всё под ключ местной командой.",
        ctaPrimary: "Бесплатная консультация",
        ctaSecondary: "Наши услуги",
        trust1: "Срок оформления",
        trust2: "Удовлетворённость клиентов",
        trust3: "Поддерживаемые языки",
        services: "Услуги",
        packages: "Пакеты",
        about: "Почему мы",
        faq: "Вопросы",
        contact: "Контакты",
        formTitle: "Расскажите о переезде",
        name: "Полное имя",
        email: "Email",
        phone: "Телефон (WhatsApp)",
        message: "Чем помочь?",
        send: "Отправить заявку",
        sent: "Спасибо! Ответим в течение 24 часов.",
      },
    };
    return d[lang];
  }, [lang]);

  const onSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* Top bar */}
      <div className="w-full border-b bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2">
            <BadgeCheck className="w-6 h-6" />
            <span className="font-extrabold text-lg md:text-xl tracking-widest uppercase">Loz Relocation Services</span>
          </a>

          <nav className="hidden md:flex items-center gap-6">
            {nav.map((n) => (
              <a key={n.href} href={n.href} className="text-sm hover:text-black/80 text-black/70">
                {n.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <div className="hidden sm:flex items-center gap-1 border rounded-full px-2 py-1">
              <Globe2 className="w-4 h-4" />
              {languages.map((l) => (
                <button
                  key={l.code}
                  onClick={() => setLang(l.code)}
                  className={`text-xs px-2 py-0.5 rounded-full ${lang === l.code ? "bg-black text-white" : "text-gray-700 hover:bg-gray-100"}`}
                >
                  {l.label}
                </button>
              ))}
            </div>
            <Button className="rounded-2xl">
              Contact
            </Button>
          </div>
        </div>
      </div>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-emerald-50 to-white" />
        <div className="relative max-w-6xl mx-auto px-4 py-16 md:py-24 grid md:grid-cols-2 gap-10 items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight leading-tight">
              {t.heroTitle}
            </h1>
            <p className="mt-4 text-lg text-gray-700 max-w-prose">
              {t.heroSubtitle}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button size="lg" className="rounded-2xl">Get a free consult</Button>
              <Button size="lg" variant="secondary" className="rounded-2xl">See services <ChevronRight className="ml-1 w-4 h-4" /></Button>
            </div>
            <div className="mt-10 grid grid-cols-3 gap-6">
              <Stat label={t.trust1} value="3–6 weeks" />
              <Stat label={t.trust2} value="4.9/5" />
              <Stat label={t.trust3} value="EN · RO · RU" />
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}>
            <Card className="rounded-2xl shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><MessageSquare className="w-5 h-5"/>Quick inquiry</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={onSubmit} className="space-y-3">
                  <Input placeholder={t.name} required />
                  <Input type="email" placeholder={t.email} required />
                  <Input placeholder={t.phone} />
                  <Textarea placeholder={t.message} className="min-h-[120px]" />
                  {submitted ? (
                    <div className="text-green-600 text-sm">{t.sent}</div>
                  ) : (
                    <Button type="submit" className="w-full rounded-2xl">{t.send}</Button>
                  )}
                  <p className="text-xs text-gray-500">By sending, you agree to be contacted via email/WhatsApp.</p>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Logos / trust */}
      <section className="py-6">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-2 md:grid-cols-6 gap-6 opacity-80">
          {["CNAM", "ASP", "EORI", "RAR", "BNM", "Notary"].map((l) => (
            <div key={l} className="text-center text-sm border rounded-xl py-3 bg-gray-50">{l}</div>
          ))}
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-end justify-between mb-10">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold">{t.services}</h2>
              <p className="text-gray-600 mt-2 max-w-2xl">End‑to‑end support in Chișinău and nationwide. Transparent pricing. Clear timelines. Native English, Romanian, and Russian support.</p>
            </div>
            <Badge variant="secondary" className="rounded-full">Fixed fees · No surprises</Badge>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((s) => (
              <Card key={s.title} className="rounded-2xl h-full">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg"><s.icon className="w-5 h-5" />{s.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-700">{s.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Packages */}
      <section id="packages" className="py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-10">{t.packages}</h2>

          <div className="grid md:grid-cols-3 gap-6">
            {packages.map((p) => (
              <Card key={p.name} className={`rounded-2xl relative ${p.featured ? "ring-2 ring-emerald-500" : ""}`}>
                {p.featured && (
                  <Badge className="absolute -top-3 left-4 rounded-full">Most popular</Badge>
                )}
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span>{p.name}</span>
                    <span className="text-2xl font-extrabold">{p.price}</span>
                  </CardTitle>
                  <p className="text-sm text-gray-500">{p.tagline}</p>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-start gap-2"><Check className="w-4 h-4 mt-0.5" /> {f}</li>
                    ))}
                  </ul>
                  <Button className="w-full mt-4 rounded-2xl">Contact</Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold">{t.about}</h2>
            <p className="mt-4 text-gray-700">We’re a boutique relocation partner dedicated to Moldova. Our bilingual case managers handle the paperwork, the phone calls, and the unexpected — so you don’t have to. Clear scope, fixed fees, and a WhatsApp update after every milestone.</p>
            <div className="mt-6 grid grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl border bg-white">
                <div className="font-semibold">Local expertise</div>
                <div className="text-sm text-gray-600 mt-1">Daily work with ASP, CNAM, banks, and city offices.</div>
              </div>
              <div className="p-4 rounded-2xl border bg-white">
                <div className="font-semibold">Transparent pricing</div>
                <div className="text-sm text-gray-600 mt-1">No hidden extras. You’ll know every fee before we file.</div>
              </div>
              <div className="p-4 rounded-2xl border bg-white">
                <div className="font-semibold">Fast response</div>
                <div className="text-sm text-gray-600 mt-1">Most messages answered in under 2 hours.</div>
              </div>
              <div className="p-4 rounded-2xl border bg-white">
                <div className="font-semibold">EN · RO · RU</div>
                <div className="text-sm text-gray-600 mt-1">Work in your language. Translate everything we file.</div>
              </div>
            </div>
          </div>

          <div>
            <Card className="rounded-2xl">
              <CardHeader>
                <CardTitle>What clients say</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {testimonials.map((t) => (
                  <div key={t.name} className="p-4 border rounded-2xl bg-white">
                    <div className="text-sm text-gray-800">“{t.quote}”</div>
                    <div className="mt-2 text-xs text-gray-500">— {t.name}, {t.role}</div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-8">{t.faq}</h2>
          <Accordion className="rounded-2xl">
            <AccordionItem value="item-1">
              <AccordionTrigger>How long does a temporary residence permit take?</AccordionTrigger>
              <AccordionContent>
                Typical filings take 3–6 weeks depending on grounds (study, work, family). Some steps require your physical presence (biometrics, notary). We guide you end‑to‑end.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger>Can you help me find an apartment before arrival?</AccordionTrigger>
              <AccordionContent>
                Yes. We shortlist options, video‑tour units, negotiate terms, and prepare a draft lease. On arrival week we schedule viewings and sign with a sworn translator if needed.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3">
              <AccordionTrigger>Do you assist with company formation and banking?</AccordionTrigger>
              <AccordionContent>
                We register your SRL, secure a legal address, handle tax registration, and introduce you to banking partners for personal and corporate accounts.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-4">
              <AccordionTrigger>What are your fees?</AccordionTrigger>
              <AccordionContent>
                We use fixed‑fee packages with clear scopes. Government fees, notary, translations, and courier costs are quoted before filing; no surprises.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-10">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">{t.contact}</h2>
            <p className="text-gray-700 mb-6">Prefer WhatsApp or email? Reach us anytime and we’ll respond quickly.</p>

            <div className="space-y-3">
              <a href="tel:+37368854444" className="flex items-center gap-3 p-3 rounded-2xl border bg-white hover:bg-gray-50"><Phone className="w-5 h-5"/> +373 68 854 444</a>
              <a href="mailto:f.lozovschi@gmail.com" className="flex items-center gap-3 p-3 rounded-2xl border bg-white hover:bg-gray-50"><Mail className="w-5 h-5"/> f.lozovschi@gmail.com</a>
              <div className="flex items-center gap-3 p-3 rounded-2xl border bg-white"><MapPin className="w-5 h-5"/> Str. București 80, Chișinău</div>
            </div>

            <Separator className="my-6" />

            <div className="rounded-2xl overflow-hidden border bg-white">
              <div className="aspect-video w-full bg-gradient-to-br from-emerald-100 to-emerald-200 flex items-center justify-center text-emerald-700">Map: Chișinău Center</div>
            </div>
          </div>

          <div>
            <Card className="rounded-2xl">
              <CardHeader>
                <CardTitle>{t.formTitle}</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={onSubmit} className="space-y-3">
                  <Input placeholder={t.name} required />
                  <Input type="email" placeholder={t.email} required />
                  <Input placeholder={t.phone} />
                  <Textarea placeholder={t.message} className="min-h-[140px]" />
                  {submitted ? (
                    <div className="text-green-600 text-sm">{t.sent}</div>
                  ) : (
                    <Button type="submit" className="w-full rounded-2xl">{t.send}</Button>
                  )}
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-4 gap-8 text-sm">
          <div>
            <div className="flex items-center gap-2 font-extrabold text-lg tracking-widest uppercase"><BadgeCheck className="w-5 h-5"/>Loz Relocation Services</div>
            <p className="text-gray-600 mt-2">End‑to‑end expat relocation in Moldova. Residency, housing, banking, vehicles, and business setup.</p>
          </div>
          <div>
            <div className="font-semibold mb-2">Company</div>
            <ul className="space-y-2">
              <li><a href="#about" className="text-gray-600 hover:text-gray-900">About</a></li>
              <li><a href="#services" className="text-gray-600 hover:text-gray-900">Services</a></li>
              <li><a href="#packages" className="text-gray-600 hover:text-gray-900">Pricing</a></li>
              <li><a href="#faq" className="text-gray-600 hover:text-gray-900">FAQ</a></li>
            </ul>
          </div>
          <div>
            <div className="font-semibold mb-2">Legal</div>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-600 hover:text-gray-900">Terms</a></li>
              <li><a href="#" className="text-gray-600 hover:text-gray-900">Privacy</a></li>
              <li><a href="#" className="text-gray-600 hover:text-gray-900">Cookie Policy</a></li>
            </ul>
          </div>
          <div>
            <div className="font-semibold mb-2">Contact</div>
            <ul className="space-y-2">
              <li className="flex items-center gap-2"><Phone className="w-4 h-4"/> +373 68 854 444</li>
              <li className="flex items-center gap-2"><Mail className="w-4 h-4"/> f.lozovschi@gmail.com</li>
              <li className="flex items-center gap-2"><MapPin className="w-4 h-4"/> Str. București 80, Chișinău</li>
            </ul>
          </div>
        </div>
        <div className="text-center text-xs text-gray-500 mt-8">© {new Date().getFullYear()} Loz Relocation Services. All rights reserved.</div>
      </footer>
    </div>
  );
}
