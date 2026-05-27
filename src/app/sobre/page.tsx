import { ButtonLink } from "@/components/ButtonLink";
import { SectionHeading } from "@/components/SectionHeading";
import { brandAttributes, brandValues, whatsappUrl } from "@/lib/site";

export const metadata = {
  title: "Sobre",
  description: "Conheça a Ordonez Advocacia de Trânsito e sua atuação jurídica em questões administrativas de trânsito."
};

export default function SobrePage() {
  return (
    <>
      <section className="relative overflow-hidden bg-navy-radial text-white">
        <div className="brand-pattern absolute inset-0 opacity-[0.07]" />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-5 py-20 lg:grid-cols-[.95fr_1.05fr] lg:px-8 lg:items-start">
          <SectionHeading
            eyebrow="Sobre a Ordonez"
            title="Excelência técnica com atendimento humano"
            description="Em um cenário em que segurança jurídica, credibilidade e responsabilidade são essenciais, a Ordonez atua para orientar condutores com rigor técnico, clareza e integridade."
            dark
          />
          <div className="rounded-[2rem] border border-white/10 bg-white/[0.06] p-8 text-sm leading-8 text-white/75 backdrop-blur">
            <p>
              A proposta do escritório é conduzir cada caso com análise criteriosa e comunicação transparente, preservando uma atuação responsável, sem promessas irreais e com dedicação ao que é juridicamente possível dentro da lei.
            </p>
            <p className="mt-5">
              A marca reflete uma advocacia séria, moderna, exclusiva e confiável, com linguagem visual limpa e posicionamento voltado à confiança, à ética e ao cuidado com o cliente.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[.9fr_1.1fr] lg:items-start">
          <SectionHeading
            eyebrow="Quem somos"
            title="Atuação jurídica com clareza, técnica e responsabilidade"
            description="A Ordonez Advocacia de Trânsito atua na orientação e defesa de condutores em demandas relacionadas à legislação de trânsito, especialmente em processos administrativos envolvendo multas, pontos, suspensão e cassação da CNH."
          />
          <div className="space-y-6 text-base leading-8 text-neutral-600">
            <p>
              O escritório trabalha com análise individualizada dos documentos apresentados pelo cliente, observando notificações, prazos, enquadramentos legais e regularidade dos procedimentos administrativos.
            </p>
            <p>
              A experiência de atendimento deve transmitir serenidade, discrição e profissionalismo, para que cada pessoa compreenda a situação em que se encontra e possa tomar decisões com maior segurança.
            </p>
            <p>
              Todo conteúdo apresentado neste site possui caráter informativo e não substitui a análise jurídica específica do caso concreto.
            </p>
            <ButtonLink href={whatsappUrl("Olá, gostaria de conhecer melhor a atuação da Ordonez.")}>Falar com o escritório</ButtonLink>
          </div>
        </div>
      </section>

      <section className="bg-brand-25">
        <div className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
          <SectionHeading
            eyebrow="Atributos"
            title="A personalidade da marca aplicada ao site"
            description="A identidade da Ordonez foi construída sobre atributos que também orientam a escrita, a experiência visual e a forma de conduzir a comunicação."
          />
          <div className="mt-10 flex flex-wrap gap-3">
            {brandAttributes.map((attribute) => (
              <span key={attribute} className="rounded-full border border-brand-100 bg-white px-5 py-3 text-sm font-semibold text-brand-500 shadow-sm">
                {attribute}
              </span>
            ))}
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {brandValues.map((value) => (
              <div key={value.title} className="rounded-[1.75rem] border border-brand-100 bg-white p-7">
                <h3 className="text-xl font-semibold text-brand-900">{value.title}</h3>
                <p className="mt-4 text-sm leading-7 text-neutral-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
