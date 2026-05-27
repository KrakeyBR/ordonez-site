import Link from "next/link";
import type { ReactNode } from "react";

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "dark" | "ghost";
  className?: string;
}

const variants = {
  primary: "bg-brand-500 text-white hover:bg-brand-700 shadow-soft",
  secondary: "border border-brand-100 bg-white text-brand-500 hover:bg-brand-50",
  dark: "bg-white text-brand-900 hover:bg-brand-50",
  ghost: "text-brand-500 hover:bg-brand-50"
};

export function ButtonLink({ href, children, variant = "primary", className = "" }: ButtonLinkProps) {
  const classes = `inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold tracking-wide transition ${variants[variant]} ${className}`;
  const isExternal = href.startsWith("http");

  if (isExternal) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
