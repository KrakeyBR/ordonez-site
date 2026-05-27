import { CheckCircle2 } from "lucide-react";
import { ButtonLink } from "@/components/ButtonLink";
import { SectionHeading } from "@/components/SectionHeading";
import { whatsappUrl } from "@/lib/site";

export const metadata = {
  title: "Recurso de multa",
  description: "Análise jurídica de multas de trânsito, autuações, notificações e prazos administrativos."
};

const points = [
  "Verificação do auto de infração e do enquadramento legal",
  "Análise das notificações e dos prazos administrativos",
  "Avaliação da autoridade autuadora e da regularidade do procedimento",
  "Orientação sobre defesa prévia, recurso ou próxima etapa cabível"
];

export default function RecursoDeMultaPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-navy-radial text-white">
        <div className="brand-pattern absolute inset-0 opacity-[0.07]" />
        <div className="relative mx-auto max-w-5xl px-5 py-20 lg:px-8">
          <SectionHeading
            eyebrow="Área de atuação"
            title="Recurso de multa"
            description="A análise de uma multa de trânsito envolve mais do que a simples discordância do condutor. É necessário verificar documentos, prazos, notificações e regularidade do procedimento."
            dark
          />
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 py-20 lg:px-8">
        <div className="space-y-5 text-base leading-8 text-neutral-600">
          <p>
            A Ordonez atua na avaliação de autuações e penalidades, identificando pontos relevantes para a apresentação de defesa prévia ou recurso administrativo, conforme a fase do processo.
          </p>
          <p>
            A estratégia depende dos documentos existentes e das particularidades do caso concreto. Por isso, é importante reunir notificações, auto de infração, dados do veículo e informações sobre o ocorrido.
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
          <ButtonLink href={whatsappUrl("Olá, gostaria de analisar uma multa de trânsito.")}>Solicitar orientação</ButtonLink>
        </div>
      </section>
    </>
  );
}
