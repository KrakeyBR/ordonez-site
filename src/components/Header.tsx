import Link from "next/link";
import { ButtonLink } from "@/components/ButtonLink";
import { BrandLogo } from "@/components/BrandLogo";
import { whatsappUrl } from "@/lib/site";

const nav = [
  { href: "/sobre", label: "Sobre" },
  { href: "/areas-de-atuacao", label: "Atuação" },
  { href: "/artigos", label: "Artigos" },
  { href: "/contato", label: "Contato" }
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-brand-100/70 bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
        <BrandLogo priority />

        <nav className="hidden items-center gap-8 lg:flex">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm font-medium text-neutral-700 transition hover:text-brand-500">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <ButtonLink href={whatsappUrl("Olá, gostaria de atendimento jurídico com a Ordonez.")}>Falar agora</ButtonLink>
        </div>

        <a href={whatsappUrl()} className="inline-flex items-center justify-center rounded-full bg-brand-500 px-4 py-2 text-xs font-semibold text-white lg:hidden">
          WhatsApp
        </a>
      </div>
    </header>
  );
}
