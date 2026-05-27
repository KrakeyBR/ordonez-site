import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck, Clock3, FileSearch, Handshake, ShieldCheck } from "lucide-react";
import { AreaCard } from "@/components/AreaCard";
import { BrandLogo } from "@/components/BrandLogo";
import { ButtonLink } from "@/components/ButtonLink";
import { SectionHeading } from "@/components/SectionHeading";
import { articles, brandValues, practiceAreas, processSteps, whatsappUrl } from "@/lib/site";

const pillars = [
  {
    icon: FileSearch,
    title: "Análise precisa",
    description: "Leitura técnica de notificações, autos, prazos, enquadramento legal e histórico do condutor."
  },
  {
    icon: ShieldCheck,
    title: "Transparência total",
    description: "Orientação clara sobre possibilidades e limites do caso, sem promessa de resultado."
  },
  {
    icon: Clock3,
    title: "Agilidade com critério",
    description: "Atendimento rápido, mas sempre fundamentado na documentação e na fase do processo."
  }
];

export default function Home() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-navy-radial text-white">
        <div className="brand-pattern absolute inset-0 opacity-[0.07]" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-white to-transparent" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 py-20 lg:grid-cols-[1.05fr_.95fr] lg:px-8 lg:py-28">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.34em] text-brand-100">Advocacia de trânsito</p>
            <h1 className="mt-6 text-balance text-5xl font-semibold tracking-tight md:text-7xl">
              Sua CNH. Em boas mãos.
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-9 text-white/75">
              Defesa e orientação jurídica em multas, pontos, suspensão e cassação da CNH, Lei Seca e processos administrativos de trânsito.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={whatsappUrl("Olá, gostaria de atendimento jurídico em uma questão de trânsito.")} variant="dark">
                Falar com a Ordonez
              </ButtonLink>
              <ButtonLink href="/areas-de-atuacao" variant="secondary" className="border-white/20 bg-white/10 text-white hover:bg-white/20">
                Ver áreas de atuação
              </ButtonLink>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -left-6 -top-6 h-32 w-32 rounded-full border border-white/20" />
            <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-black/30 p-8 shadow-dark backdrop-blur">
              <div className="absolute inset-0 brand-pattern opacity-[0.08]" />
              <div className="relative">
                <BrandLogo variant="white" href="" className="w-[255px]" />
                <div className="mt-10 border-t border-white/10 pt-8">
                  <BadgeCheck className="h-10 w-10 text-brand-100" />
                  <h2 className="mt-7 text-2xl font-semibold tracking-tight">Quando o direito de dirigir está em jogo, o procedimento importa.</h2>
                  <p className="mt-5 text-sm leading-7 text-white/70">
                    Datas, notificações, competência do órgão, enquadramento legal e documentação podem alterar a leitura do caso. Antes de agir, entenda a fase do processo.
                  </p>
                </div>
                <div className="mt-8 grid gap-3 text-sm text-white/80 sm:grid-cols-2">
                  <span className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">Multas</span>
                  <span className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">Pontuação</span>
                  <span className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">Suspensão</span>
                  <span className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">Cassação</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-[.9fr_1.1fr] lg:items-end">
          <SectionHeading
            eyebrow="Posicionamento"
            title="Seriedade, modernidade e confiança no mesmo atendimento"
            description="A marca foi construída para comunicar segurança jurídica, elegância e proximidade, sem apelos exagerados ou linguagem de promessa."
          />
          <div className="rounded-[2rem] border border-brand-100 bg-brand-50 p-7 text-sm leading-7 text-neutral-700">
            <strong className="text-brand-500">A proposta da Ordonez</strong> é unir precisão jurídica e atendimento humano: análise criteriosa, informações transparentes e condução responsável em cada etapa do processo de trânsito.
          </div>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {pillars.map((pillar) => (
            <div key={pillar.title} className="rounded-[1.75rem] border border-brand-100/70 bg-white p-7 shadow-sm">
              <pillar.icon className="h-8 w-8 text-brand-500" />
              <h3 className="mt-6 text-xl font-semibold tracking-tight text-brand-900">{pillar.title}</h3>
              <p className="mt-4 text-sm leading-7 text-neutral-600">{pillar.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-brand-25">
        <div className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
          <SectionHeading
            eyebrow="Áreas de atuação"
            title="Questões de trânsito exigem leitura técnica do caso"
            description="A Ordonez atua em frentes administrativas e jurídicas relacionadas ao direito de trânsito, sempre a partir dos documentos e da fase em que o caso se encontra."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {practiceAreas.map((area) => (
              <AreaCard key={area.title} {...area} />
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-brand-900 text-white">
        <div className="brand-pattern absolute inset-0 opacity-[0.08]" />
        <div className="relative mx-auto max-w-7xl px-5 py-20 lg:px-8">
          <SectionHeading
            eyebrow="Método de atendimento"
            title="Um caminho claro para entender o processo"
            description="A análise não começa pela promessa. Começa pelos documentos, prazos e fundamentos do procedimento."
            dark
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((item) => (
              <div key={item.step} className="rounded-[1.75rem] border border-white/10 bg-white/[0.06] p-7 backdrop-blur">
                <p className="text-sm font-semibold text-brand-100">{item.step}</p>
                <h3 className="mt-5 text-xl font-semibold tracking-tight">{item.title}</h3>
                <p className="mt-4 text-sm leading-7 text-white/70">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[.95fr_1.05fr] lg:items-center">
          <div className="relative overflow-hidden rounded-[2rem] bg-brand-50 p-8">
            <Image src="/logo-mark-blue.png" alt="Símbolo da marca Ordonez" width={360} height={360} className="mx-auto h-auto w-[220px] opacity-95" />
            <div className="brand-pattern absolute inset-0 opacity-[0.12]" />
          </div>
          <div>
            <SectionHeading
              eyebrow="Valores da marca"
              title="Atendimento premium sem perder a clareza"
              description="A identidade da Ordonez parte de atributos como determinação, dedicação, elegância, experiência, transparência e honestidade. No site, esses pontos viram linguagem, hierarquia visual e experiência de navegação."
            />
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {brandValues.map((value) => (
                <div key={value.title} className="rounded-3xl border border-brand-100 bg-white p-6">
                  <h3 className="font-semibold text-brand-900">{value.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-neutral-600">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-brand-25">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-20 lg:grid-cols-[.9fr_1.1fr] lg:px-8 lg:items-start">
          <SectionHeading
            eyebrow="Conteúdo informativo"
            title="Informação jurídica para evitar decisões precipitadas"
            description="Artigos objetivos sobre multas, CNH e processos administrativos de trânsito, com linguagem clara e responsável."
          />
          <div className="space-y-4">
            {articles.slice(0, 3).map((article) => (
              <Link key={article.slug} href="/artigos" className="group block rounded-[1.5rem] border border-brand-100 bg-white p-6 transition hover:-translate-y-1 hover:shadow-soft">
                <h3 className="text-lg font-semibold tracking-tight text-brand-900">{article.title}</h3>
                <p className="mt-3 text-sm leading-7 text-neutral-600">{article.excerpt}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand-500">
                  Ler conteúdo <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-16 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 rounded-[2rem] bg-navy-radial p-8 text-white shadow-dark lg:flex-row lg:items-center lg:p-10">
          <div>
            <div className="mb-7 flex items-center gap-3 text-brand-100">
              <Handshake className="h-5 w-5" />
              <span className="text-xs font-semibold uppercase tracking-[0.28em]">Atendimento jurídico</span>
            </div>
            <h2 className="text-balance text-3xl font-semibold tracking-tight md:text-4xl">Recebeu uma notificação ou teve problema com sua CNH?</h2>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-white/70">
              Reúna os documentos e solicite uma análise antes de deixar prazos vencerem.
            </p>
          </div>
          <ButtonLink href={whatsappUrl("Olá, recebi uma notificação de trânsito e gostaria de orientação.")} variant="dark">
            Iniciar atendimento
          </ButtonLink>
        </div>
      </section>
    </>
  );
}
