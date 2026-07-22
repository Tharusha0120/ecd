import Link from "next/link";
import Button from "@/components/ui/Button";
import GradientPanel from "@/components/ui/GradientPanel";

export default function NotFound() {
  return (
    <section className="relative flex min-h-svh items-center justify-center overflow-hidden bg-charcoal-deep">
      <div className="absolute inset-0 opacity-40">
        <GradientPanel seed="404-page" tone="charcoal" className="h-full w-full" />
      </div>
      <div className="relative z-10 mx-auto max-w-lg px-6 text-center">
        <p className="eyebrow mb-5 text-primary-light">Off the plan</p>
        <h1 className="font-heading text-6xl font-medium text-white sm:text-7xl">404</h1>
        <p className="mt-5 text-base leading-relaxed text-white/70">
          This page doesn&rsquo;t exist on our site plan. Let&rsquo;s get you back to
          solid ground.
        </p>
        <div className="mt-10 flex justify-center">
          <Button href="/">Back to home</Button>
        </div>
      </div>
    </section>
  );
}
