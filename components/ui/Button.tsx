import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ReactNode } from "react";

interface ButtonProps {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
  showIcon?: boolean;
}

export default function Button({
  href,
  children,
  variant = "primary",
  className = "",
  showIcon = true,
}: ButtonProps) {
  const base =
    "group inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium tracking-wide transition-all duration-300 ease-studio focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

  const styles = {
    primary: "bg-primary text-white hover:bg-primary-dark",
    secondary: "bg-charcoal text-white hover:bg-charcoal-deep",
    ghost: "bg-transparent text-inherit border border-current/25 hover:border-current/60",
  };

  return (
    <Link href={href} className={`${base} ${styles[variant]} ${className}`}>
      {children}
      {showIcon && (
        <ArrowUpRight
          className="h-4 w-4 transition-transform duration-300 ease-studio group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden="true"
        />
      )}
    </Link>
  );
}
