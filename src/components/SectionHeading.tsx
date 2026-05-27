interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  center?: boolean;
  dark?: boolean;
}

export function SectionHeading({ eyebrow, title, description, center = false, dark = false }: SectionHeadingProps) {
  return (
    <div className={center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      {eyebrow && (
        <p className={`text-xs font-semibold uppercase tracking-[0.32em] ${dark ? "text-brand-100" : "text-brand-500"}`}>
          {eyebrow}
        </p>
      )}
      <h2 className={`mt-4 text-balance text-3xl font-semibold tracking-tight md:text-5xl ${dark ? "text-white" : "text-brand-900"}`}>
        {title}
      </h2>
      {description && (
        <p className={`mt-5 text-base leading-8 ${dark ? "text-white/75" : "text-neutral-600"}`}>{description}</p>
      )}
    </div>
  );
}
