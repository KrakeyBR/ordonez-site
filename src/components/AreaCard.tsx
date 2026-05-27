import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface AreaCardProps {
  title: string;
  href: string;
  description: string;
  highlight?: string;
}

export function AreaCard({ title, href, description, highlight }: AreaCardProps) {
  return (
    <Link
      href={href}
      className="group relative overflow-hidden rounded-[1.75rem] border border-brand-100/70 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-brand-300 hover:shadow-soft"
    >
      <div className="absolute -right-14 -top-14 h-36 w-36 rounded-full bg-brand-50 transition group-hover:bg-brand-100" />
      {highlight && <p className="relative text-xs font-semibold uppercase tracking-[0.22em] text-brand-500">{highlight}</p>}
      <h3 className="relative mt-4 text-2xl font-semibold tracking-tight text-brand-900">{title}</h3>
      <p className="relative mt-4 text-sm leading-7 text-neutral-600">{description}</p>
      <span className="relative mt-7 inline-flex items-center gap-2 text-sm font-semibold text-brand-500">
        Saiba mais <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
      </span>
    </Link>
  );
}
