import GradientPanel from "@/components/ui/GradientPanel";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  seed: string;
}

export default function PageHeader({ eyebrow, title, description, seed }: PageHeaderProps) {
  return (
    <section className="relative flex h-[52vh] min-h-[420px] w-full items-end overflow-hidden bg-charcoal-deep">
      <div className="absolute inset-0">
        <GradientPanel seed={seed} tone="charcoal" className="h-full w-full" />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-deep via-charcoal-deep/70 to-charcoal-deep/30" />
      </div>
      <div className="relative z-10 mx-auto w-full max-w-content px-6 pb-16 pt-32 sm:px-10 lg:px-16">
        <p className="eyebrow mb-5 text-primary-light">{eyebrow}</p>
        <h1 className="max-w-3xl text-balance font-heading text-4xl font-medium leading-tight text-white sm:text-5xl md:text-6xl">
          {title}
        </h1>
        {description && (
          <p className="mt-6 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
