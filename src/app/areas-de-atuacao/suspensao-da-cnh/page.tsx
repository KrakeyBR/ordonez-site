import { CheckCircle2 } from "lucide-react";
import { ButtonLink } from "@/components/ButtonLink";
import { SectionHeading } from "@/components/SectionHeading";
import { whatsappUrl } from "@/lib/site";

export const metadata = {
  title: "Suspensão da CNH",
  description: "Defesa e orientação em processos administrativos de suspensão do direito de dirigir."
};

const points = [
  "Conferência da notificação de instauração do processo",
  "Análise da pontuação ou da infração que gerou a suspensão",
  "Verificação de prazos, fases e documentos disponíveis",
  "Orientação sobre manifestação administrativa e acompanhamento"
];

export default function SuspensaoPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-navy-radial text-white">
        <div className="brand-pattern absolute inset-0 opacity-[0.07]" />
        <div className="relative mx-auto max-w-5xl px-5 py-20 lg:px-8">
          <SectionHeading
            eyebrow="Área de atuação"
            title="Suspensão da CNH"
            description="O processo de suspensão do direito de dirigir exige atenção a notificações, pontuação, infrações específicas e prazos de defesa."
            dark
          />
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 py-20 lg:px-8">
        <div className="space-y-5 text-base leading-8 text-neutral-600">
          <p>
            A atuação envolve a análise do procedimento administrativo, da origem da penalidade e das possibilidades de manifestação do condutor perante o órgão competente.
          </p>
          <p>
            Antes de cumprir qualquer etapa sem orientação, é recomendável compreender a fase do processo, os riscos envolvidos e os documentos disponíveis.
          </p>
        </div>
        <div className="mt-10 grid gap-4">
          {points.map((point) => (
            <div key={point} className="flex gap-3 rounded-2xl border border-brand-100 bg-brand-25 p-5 text-sm text-neutral-700">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-500" />
              <span>{point}</span>
            </div>
          ))}
        </div>
        <div className="mt-10">
          <ButtonLink href={whatsappUrl("Olá, recebi uma notificação de suspensão da CNH e gostaria de orientação.")}>Solicitar orientação</ButtonLink>
        </div>
      </section>
    </>
  );
}
