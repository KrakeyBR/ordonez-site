import { CheckCircle2 } from "lucide-react";
import { ButtonLink } from "@/components/ButtonLink";
import { SectionHeading } from "@/components/SectionHeading";
import { whatsappUrl } from "@/lib/site";

export const metadata = {
  title: "Cassação da CNH",
  description: "Atuação jurídica em processos administrativos de cassação da Carteira Nacional de Habilitação."
};

const points = [
  "Análise da origem da penalidade de cassação",
  "Conferência de notificações, prazos e fundamentos apresentados",
  "Avaliação do histórico do condutor e dos documentos do processo",
  "Orientação sobre defesa administrativa conforme a fase do caso"
];

export default function CassacaoPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-navy-radial text-white">
        <div className="brand-pattern absolute inset-0 opacity-[0.07]" />
        <div className="relative mx-auto max-w-5xl px-5 py-20 lg:px-8">
          <SectionHeading
            eyebrow="Área de atuação"
            title="Cassação da CNH"
            description="A cassação da CNH é uma penalidade grave e deve ser analisada com cuidado, especialmente quanto aos fundamentos, notificações e direito de defesa."
            dark
          />
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 py-20 lg:px-8">
        <div className="space-y-5 text-base leading-8 text-neutral-600">
          <p>
            A Ordonez atua na análise de processos de cassação, verificando a regularidade do procedimento e os elementos que podem ser apresentados em defesa administrativa.
          </p>
          <p>
            Cada caso deve ser examinado de forma individual, considerando o histórico do condutor, a origem da penalidade e a documentação do processo.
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
          <ButtonLink href={whatsappUrl("Olá, preciso de orientação sobre cassação da CNH.")}>Solicitar orientação</ButtonLink>
        </div>
      </section>
    </>
  );
}
