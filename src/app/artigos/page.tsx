import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { articles } from "@/lib/site";

export const metadata = {
  title: "Artigos",
  description: "Conteúdos informativos sobre direito de trânsito, multas, CNH e processos administrativos."
};

export default function ArtigosPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-navy-radial text-white">
        <div className="brand-pattern absolute inset-0 opacity-[0.07]" />
        <div className="relative mx-auto max-w-7xl px-5 py-20 lg:px-8">
          <SectionHeading
            eyebrow="Artigos"
            title="Conteúdos informativos sobre direito de trânsito"
            description="Materiais objetivos para ajudar condutores a compreenderem multas, processos administrativos e cuidados com a CNH."
            dark
          />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {articles.map((article) => (
            <article key={article.slug} className="rounded-[1.75rem] border border-brand-100 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-soft">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-500">Direito de trânsito</p>
              <h2 className="mt-5 text-xl font-semibold tracking-tight text-brand-900">{article.title}</h2>
              <p className="mt-4 text-sm leading-7 text-neutral-600">{article.excerpt}</p>
              <Link href="/contato" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-500">
                Solicitar análise <ArrowRight className="h-4 w-4" />
              </Link>
            </article>
          ))}
        </div>
        <div className="mt-12 rounded-[2rem] bg-brand-25 p-7 text-sm leading-7 text-neutral-600">
          <strong className="text-brand-900">Observação:</strong> os artigos desta página são informativos. Para publicar textos completos de blog, crie páginas individuais em <strong>src/app/artigos/[slug]</strong> ou integre um CMS no futuro.
        </div>
      </section>
    </>
  );
}
