import { CheckCircle2 } from "lucide-react";
import { ButtonLink } from "@/components/ButtonLink";
import { SectionHeading } from "@/components/SectionHeading";
import { whatsappUrl } from "@/lib/site";

export const metadata = {
  title: "Lei Seca",
  description: "Análise jurídica de autos e processos administrativos relacionados à fiscalização da Lei Seca."
};

const points = [
  "Análise do auto de infração e registros relacionados à abordagem",
  "Verificação de notificações e prazos administrativos",
  "Avaliação dos documentos conforme a fase do procedimento",
  "Orientação sobre riscos, deveres e alternativas administrativas"
];

export default function LeiSecaPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-navy-radial text-white">
        <div className="brand-pattern absolute inset-0 opacity-[0.07]" />
        <div className="relative mx-auto max-w-5xl px-5 py-20 lg:px-8">
          <SectionHeading
            eyebrow="Área de atuação"
            title="Lei Seca"
            description="Casos relacionados à Lei Seca exigem avaliação cuidadosa dos autos, notificações, procedimentos adotados e prazos administrativos."
            dark
          />
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 py-20 lg:px-8">
        <div className="space-y-5 text-base leading-8 text-neutral-600">
          <p>
            A atuação da Ordonez envolve a análise técnica dos documentos e da regularidade do procedimento, considerando a fase em que o processo se encontra.
          </p>
          <p>
            O atendimento busca orientar o condutor de forma clara, para que ele compreenda seus direitos, deveres e alternativas administrativas.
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
          <ButtonLink href={whatsappUrl("Olá, preciso de orientação sobre um caso de Lei Seca.")}>Solicitar orientação</ButtonLink>
        </div>
      </section>
    </>
  );
}
