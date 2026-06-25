type SectionHeadingProps = {
  eyebrow: string;
  eyebrowJa?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
};

export function SectionHeading({
  eyebrow,
  eyebrowJa,
  title,
  description,
  align = "left",
}: SectionHeadingProps) {
  const alignClass = align === "center" ? "text-center mx-auto" : "";

  return (
    <div className={`max-w-2xl ${alignClass}`}>
      <p className="text-sm font-medium tracking-[0.2em] text-accent uppercase">
        {eyebrow}
        {eyebrowJa ? (
          <span className="ml-2 font-serif text-base tracking-normal text-muted normal-case">
            {eyebrowJa}
          </span>
        ) : null}
      </p>
      <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-lg leading-relaxed text-muted">{description}</p>
      ) : null}
      <div className={`divider-wave mt-6 ${align === "center" ? "mx-auto w-32" : "w-24"}`} />
    </div>
  );
}
