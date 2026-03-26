import Link from "next/link";
import { site } from "@/lib/site-config";
import { FaqJsonLd, VideoJsonLd } from "@/components/json-ld";
import { VideoEmbed } from "@/components/video-embed";

const stats = [
  { value: "12k+", label: "alunos e clientes atendidos" },
  { value: "4,9", label: "nota média (avaliações verificadas)" },
  { value: "48h", label: "garantia de reembolso" },
];

const proofAvatars = ["M", "R", "C", "L", "P"];

const faqItems = [
  {
    question: "Serve para iniciante absoluto?",
    answer:
      "Sim. O vídeo começa do contexto e avança só depois que a base está clara — você acompanha no seu ritmo e pode rever quando quiser.",
  },
  {
    question: "É produto físico ou digital?",
    answer:
      "Este exemplo de página é para oferta digital com entrega online. Se você vende físico, o mesmo fluxo VSL funciona — ajustamos garantia e logística na copy.",
  },
  {
    question: "Quanto tempo tenho de acesso?",
    answer:
      "Defina na sua oferta real. Aqui usamos copy de exemplo; no checkout você confirma prazo, bônus e suporte.",
  },
  {
    question: "Como funciona a garantia?",
    answer:
      "Prazo e condições ficam explícitos antes do pagamento. Transparência reduz chargeback e aumenta conversão.",
  },
];

const videoBullets = [
  "O erro nº1 que impede resultado — e como contornar na prática.",
  "O mini-sistema em 3 etapas para aplicar ainda esta semana.",
  "O critério para saber se o método é para você (sem ilusão).",
];

const embedBase = `https://www.youtube-nocookie.com/embed/${site.vsl.youtubeId}`;
const thumbUrl = `https://i.ytimg.com/vi/${site.vsl.youtubeId}/hqdefault.jpg`;

function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-stone-200/90 bg-white/90 backdrop-blur-md supports-[backdrop-filter]:bg-white/75">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4 sm:h-16 sm:px-6">
        <Link
          href="/"
          className="min-w-0 truncate text-base font-semibold tracking-tight text-stone-900 sm:text-lg"
        >
          {site.name}
        </Link>
        <nav
          className="hidden items-center gap-6 text-sm font-medium text-stone-600 md:flex"
          aria-label="Seções"
        >
          <Link href="#prova" className="transition hover:text-stone-900">
            Prova social
          </Link>
          <Link href="#video" className="transition hover:text-stone-900">
            Vídeo
          </Link>
          <Link href="#faq" className="transition hover:text-stone-900">
            FAQ
          </Link>
        </nav>
        <Link
          href={site.ctaPrimary.href}
          className="shrink-0 rounded-full bg-emerald-600 px-3 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-emerald-700 sm:px-4 sm:text-sm"
        >
          {site.ctaPrimary.label}
        </Link>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section
      className="relative overflow-hidden border-b border-stone-200 bg-gradient-to-b from-emerald-50/80 via-white to-white"
      aria-labelledby="hero-heading"
    >
      <div
        className="pointer-events-none absolute -right-24 top-10 h-80 w-80 rounded-full bg-emerald-400/25 blur-3xl motion-reduce:opacity-40"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -left-16 bottom-0 h-64 w-64 rounded-full bg-amber-200/40 blur-3xl motion-reduce:opacity-40"
        aria-hidden
      />
      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <p className="inline-flex items-center rounded-full border border-emerald-200/80 bg-white/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-emerald-800 opacity-0 shadow-sm animate-[fade-in-up_0.55s_ease-out_forwards] motion-reduce:animate-none motion-reduce:opacity-100 sm:text-xs">
            Aula gratuita · VSL · vaga limitada
          </p>
          <h1
            id="hero-heading"
            className="mt-5 text-balance text-3xl font-semibold tracking-tight text-stone-900 opacity-0 animate-[fade-in-up_0.55s_ease-out_0.06s_forwards] motion-reduce:animate-none motion-reduce:opacity-100 sm:text-4xl sm:leading-tight lg:text-5xl"
          >
            Descubra o método para{" "}
            <span className="text-emerald-700">[resultado principal]</span> — em
            menos de [tempo], sem complicar.
          </h1>
          <p className="mt-6 text-pretty text-base leading-relaxed text-stone-600 opacity-0 animate-[fade-in-up_0.55s_ease-out_0.12s_forwards] motion-reduce:animate-none motion-reduce:opacity-100 sm:text-lg">
            Assista ao vídeo abaixo e veja o passo a passo que nossos alunos usam
            no dia a dia. É direto ao ponto: o que funciona, o que cortar e por
            onde começar hoje.
          </p>
          <div className="mt-9 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center sm:gap-4 opacity-0 animate-[fade-in-up_0.55s_ease-out_0.18s_forwards] motion-reduce:animate-none motion-reduce:opacity-100">
            <Link
              href={site.ctaPrimary.href}
              className="inline-flex h-12 items-center justify-center rounded-full bg-emerald-600 px-8 text-base font-semibold text-white shadow-lg shadow-emerald-600/20 transition hover:bg-emerald-700 active:scale-[0.99] motion-reduce:active:scale-100"
            >
              {site.ctaPrimary.label}
            </Link>
            <Link
              href={site.ctaSecondary.href}
              className="inline-flex h-12 items-center justify-center rounded-full border border-stone-300 bg-white px-8 text-base font-semibold text-stone-800 transition hover:border-stone-400 hover:bg-stone-50 active:scale-[0.99] motion-reduce:active:scale-100"
            >
              {site.ctaSecondary.label}
            </Link>
          </div>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3 text-xs text-stone-500 opacity-0 animate-[fade-in_0.5s_ease-out_0.28s_forwards] motion-reduce:animate-none motion-reduce:opacity-100 sm:text-sm">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 ring-1 ring-stone-200/80">
              <span className="text-amber-500" aria-hidden>
                ★★★★★
              </span>
              <span className="font-medium text-stone-700">4,9/5</span>
              <span className="hidden sm:inline">· milhares de avaliações</span>
            </span>
            <span className="hidden sm:inline">·</span>
            <span>Pagamento seguro · suporte em PT-BR</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function SocialProof() {
  return (
    <section
      id="prova"
      className="scroll-mt-20 border-b border-stone-200 bg-white py-14 [content-visibility:auto] sm:py-16"
      aria-labelledby="prova-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col items-center gap-8 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-xl text-center lg:text-left">
            <h2
              id="prova-heading"
              className="text-2xl font-semibold tracking-tight text-stone-900 sm:text-3xl"
            >
              Resultados reais de quem aplicou o método
            </h2>
            <p className="mt-3 text-stone-600">
              Números e depoimentos substituem promessa vazia — padrão clássico
              de LP de alta conversão.
            </p>
            <div className="mt-6 flex justify-center gap-2 lg:justify-start">
              {proofAvatars.map((letter, i) => (
                <span
                  key={`${letter}-${i}`}
                  className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-gradient-to-br from-emerald-100 to-emerald-200 text-sm font-bold text-emerald-900 shadow-sm ring-1 ring-stone-200/80"
                  style={{ marginLeft: i === 0 ? 0 : -10 }}
                >
                  {letter}
                </span>
              ))}
              <span className="ml-3 self-center text-sm font-medium text-stone-600">
                +2.400 este mês
              </span>
            </div>
          </div>
          <dl className="grid w-full max-w-md grid-cols-3 gap-4 text-center sm:gap-6">
            {stats.map((s) => (
              <div
                key={s.label}
                className="rounded-2xl border border-stone-100 bg-stone-50/80 px-3 py-4 transition hover:border-emerald-200/60 hover:shadow-sm"
              >
                <dt className="text-2xl font-semibold tabular-nums text-stone-900 sm:text-3xl">
                  {s.value}
                </dt>
                <dd className="mt-1 text-[11px] leading-snug text-stone-600 sm:text-xs">
                  {s.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <figure className="mt-12 rounded-2xl border border-stone-200 bg-stone-50/50 p-6 sm:p-8">
          <blockquote className="text-center text-lg leading-relaxed text-stone-800 sm:text-xl">
            “Eu achava que precisava de mais tráfego. O vídeo mostrou onde eu
            perdia venda todos os dias. Em 14 dias reorganizei a oferta e
            subi conversão.”
          </blockquote>
          <figcaption className="mt-5 text-center text-sm text-stone-500">
            <span className="font-semibold text-stone-800">Ana P.</span> ·
            empreendedora digital ·{" "}
            <span className="italic">depoimento ilustrativo</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

function CtaBand() {
  return (
    <section
      className="border-b border-stone-200 bg-gradient-to-r from-emerald-700 to-emerald-600 py-10 text-white [content-visibility:auto]"
      aria-label="Chamada para ação"
    >
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 text-center sm:flex-row sm:px-6 sm:text-left">
        <p className="max-w-xl text-base font-medium leading-snug sm:text-lg">
          Se você quer o próximo passo depois do vídeo, reserve sua vaga — as
          condições podem mudar após o lote atual.
        </p>
        <Link
          href={site.ctaPrimary.href}
          className="inline-flex h-12 shrink-0 items-center justify-center rounded-full bg-white px-8 text-base font-semibold text-emerald-800 shadow-lg transition hover:bg-emerald-50"
        >
          {site.ctaPrimary.label}
        </Link>
      </div>
    </section>
  );
}

function VideoSection() {
  return (
    <section
      id="video"
      className="scroll-mt-20 border-b border-stone-200 bg-white py-16 [content-visibility:auto] sm:py-20"
      aria-labelledby="video-heading"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
            Assista antes de decidir
          </p>
          <h2
            id="video-heading"
            className="mt-3 text-balance text-2xl font-semibold tracking-tight text-stone-900 sm:text-3xl"
          >
            A aula em vídeo que resume o método completo
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-pretty text-stone-600">
            O player só carrega quando você chega nesta seção — menos peso no
            primeiro carregamento, melhor experiência no celular.
          </p>
        </div>
        <div className="mt-10">
          <VideoEmbed
            youtubeId={site.vsl.youtubeId}
            title={site.vsl.title}
          />
        </div>
        <ul className="mt-10 space-y-3 rounded-2xl border border-stone-200 bg-stone-50/80 p-6 sm:p-8">
          {videoBullets.map((line) => (
            <li key={line} className="flex gap-3 text-left text-stone-700">
              <span
                className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-xs font-bold text-white"
                aria-hidden
              >
                ✓
              </span>
              <span className="leading-relaxed">{line}</span>
            </li>
          ))}
        </ul>
        <div className="mt-10 flex justify-center">
          <Link
            href={site.ctaPrimary.href}
            className="inline-flex h-12 items-center justify-center rounded-full bg-emerald-600 px-10 text-base font-semibold text-white shadow-md transition hover:bg-emerald-700"
          >
            {site.ctaPrimary.label}
          </Link>
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  return (
    <section
      id="faq"
      className="scroll-mt-20 border-b border-stone-200 bg-stone-50 py-16 [content-visibility:auto] sm:py-20"
      aria-labelledby="faq-heading"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <h2
          id="faq-heading"
          className="text-center text-2xl font-semibold tracking-tight text-stone-900 sm:text-3xl"
        >
          Perguntas frequentes
        </h2>
        <p className="mt-4 text-center text-stone-600">
          Tire objeções antes do checkout — isso sobe conversão e melhora o FAQ
          nos buscadores.
        </p>
        <div className="mt-10 space-y-3">
          {faqItems.map((item) => (
            <details
              key={item.question}
              className="rounded-2xl border border-stone-200 bg-white px-5 py-1 shadow-sm open:ring-1 open:ring-emerald-200/50 open:[&_summary]:after:content-['−']"
            >
              <summary className="cursor-pointer list-none py-4 pr-2 font-semibold text-stone-900 after:float-right after:text-stone-400 after:content-['+']">
                {item.question}
              </summary>
              <p className="pb-4 text-sm leading-relaxed text-stone-600">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section
      id="contato"
      className="scroll-mt-20 bg-gradient-to-b from-emerald-600 to-emerald-800 py-16 text-white sm:py-20"
      aria-labelledby="contato-heading"
    >
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
        <h2
          id="contato-heading"
          className="text-2xl font-semibold sm:text-3xl"
        >
          Último passo: falar com o time e fechar sua condição
        </h2>
        <p className="mt-4 text-emerald-50">
          Substitua por checkout, Typeform ou link de pagamento — esta área é o
          fechamento da VSL.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href={`mailto:${site.contact.email}?subject=${encodeURIComponent(site.name)}%20%E2%80%93%20${encodeURIComponent("Quero garantir minha vaga")}`}
            className="inline-flex h-12 min-w-[200px] items-center justify-center rounded-full bg-white px-8 text-base font-semibold text-emerald-800 shadow-lg transition hover:bg-emerald-50"
          >
            Enviar e-mail
          </a>
          <a
            href={`https://wa.me/${site.contact.phone.replace(/\D/g, "")}`}
            className="inline-flex h-12 min-w-[200px] items-center justify-center rounded-full border-2 border-white/85 px-8 text-base font-semibold text-white transition hover:bg-white/10"
            rel="noopener noreferrer"
            target="_blank"
          >
            WhatsApp
          </a>
        </div>
        <p className="mt-8 text-sm text-emerald-100/95">
          {site.contact.email} · {site.contact.phone}
        </p>
      </div>
    </section>
  );
}

function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-stone-200 bg-stone-50 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6">
        <p className="text-center text-sm text-stone-600 sm:text-left">
          © {year} {site.name}. LP VSL · Next.js · Tailwind · performance-first.
        </p>
        <div className="flex gap-6 text-sm font-medium text-stone-600">
          <Link href="#faq" className="hover:text-stone-900">
            FAQ
          </Link>
          <Link href="#contato" className="hover:text-stone-900">
            Contato
          </Link>
        </div>
      </div>
    </footer>
  );
}

export function LandingPage() {
  return (
    <>
      <VideoJsonLd
        name={site.vsl.title}
        description={site.description}
        thumbnailUrl={thumbUrl}
        embedUrl={embedBase}
      />
      <FaqJsonLd items={faqItems} />
      <Header />
      <main>
        <Hero />
        <SocialProof />
        <CtaBand />
        <VideoSection />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
