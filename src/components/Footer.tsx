import Link from "next/link";
import { BrandLogo } from "@/components/BrandLogo";
import { siteConfig, whatsappUrl } from "@/lib/site";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-brand-900 text-white">
      <div className="brand-pattern absolute inset-0 opacity-[0.08]" />
      <div className="relative mx-auto grid max-w-7xl gap-10 px-5 py-14 lg:grid-cols-[1.4fr_.7fr_.9fr] lg:px-8">
        <div>
          <BrandLogo variant="white" href="/" />
          <p className="mt-6 max-w-xl text-sm leading-7 text-white/70">
            Conteúdo de caráter informativo. A análise de qualquer situação depende da avaliação individualizada dos documentos e do procedimento administrativo.
          </p>
        </div>
        <div>
          <p className="font-semibold">Navegação</p>
          <div className="mt-4 flex flex-col gap-3 text-sm text-white/70">
            <Link href="/sobre" className="hover:text-white">Sobre</Link>
            <Link href="/areas-de-atuacao" className="hover:text-white">Áreas de atuação</Link>
            <Link href="/artigos" className="hover:text-white">Artigos</Link>
            <Link href="/contato" className="hover:text-white">Contato</Link>
          </div>
        </div>
        <div>
          <p className="font-semibold">Atendimento</p>
          <div className="mt-4 space-y-3 text-sm text-white/70">
            <p>{siteConfig.address}</p>
            <p>{siteConfig.businessHours}</p>
            <a href={whatsappUrl()} className="block text-white hover:text-brand-100">{siteConfig.phone}</a>
            <a href={`mailto:${siteConfig.email}`} className="block hover:text-white">{siteConfig.email}</a>
          </div>
        </div>
      </div>
      <div className="relative border-t border-white/10 py-5 text-center text-xs text-white/50">
        © {new Date().getFullYear()} Ordonez Advocacia de Trânsito. Todos os direitos reservados.
      </div>
    </footer>
  );
}
