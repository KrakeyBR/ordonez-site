import Image from "next/image";
import Link from "next/link";

interface BrandLogoProps {
  variant?: "blue" | "white";
  href?: string;
  className?: string;
  priority?: boolean;
}

export function BrandLogo({ variant = "blue", href = "/", className = "", priority = false }: BrandLogoProps) {
  const logo = variant === "white" ? "/logo-ordonez-white.png" : "/logo-ordonez-gray.png";
  const content = (
    <Image
      src={logo}
      alt="Ordonez Advocacia de Trânsito"
      width={348}
      height={100}
      priority={priority}
      className={`h-auto w-[190px] md:w-[230px] ${className}`}
    />
  );

  if (!href) return content;

  return (
    <Link href={href} aria-label="Página inicial da Ordonez Advocacia de Trânsito" className="inline-flex">
      {content}
    </Link>
  );
}
