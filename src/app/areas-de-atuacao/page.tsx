import { AreaCard } from "@/components/AreaCard";
import { ButtonLink } from "@/components/ButtonLink";
import { SectionHeading } from "@/components/SectionHeading";
import { practiceAreas, whatsappUrl } from "@/lib/site";

export const metadata = {
  title: "Áreas de atuação",
  description: "Atuação em recurso de multa, suspensão da CNH, cassação da CNH, Lei Seca, pontuação e processos administrativos de trânsito."
};

export default function AreasPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-navy-radial text-white">
        <div className="brand-pattern absolute inset-0 opacity-[0.07]" />
        <div className="relative mx-auto max-w-7xl px-5 py-20 lg:px-8">
          <SectionHeading
            eyebrow="Áreas de atuação"
            title="Defesa e orientação em processos de trânsito"
            description="Cada situação exige análise própria. A atuação começa pela leitura dos documentos, da fase do procedimento e dos prazos disponíveis."
            dark
          />
        </div>
      </section>

      <section className="bg-brand-25">
        <div className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {practiceAreas.map((area) => (
              <AreaCard key={area.title} {...area} />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <div className="rounded-[2rem] border border-brand-100 bg-white p-8 shadow-sm lg:p-10">
          <SectionHeading
            eyebrow="Primeiro passo"
            title="Tenha os documentos em mãos"
            description="Para uma análise inicial, reúna notificação recebida, auto de infração, CNH, documento do veículo e qualquer comunicação enviada pelo órgão de trânsito."
          />
          <div className="mt-8">
            <ButtonLink href={whatsappUrl("Olá, gostaria de analisar documentos de uma questão de trânsito.")}>Solicitar análise</ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
