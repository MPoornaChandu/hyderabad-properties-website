import Link from "next/link";
import type { ComponentType, ReactNode } from "react";
import type { LucideProps } from "lucide-react";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  icon?: ComponentType<LucideProps>;
  variant?: "primary" | "secondary" | "outline" | "ghost";
  className?: string;
};

const variants = {
  primary:
    "bg-[#0f6b4f] text-white shadow-sm hover:bg-[#0b563f] focus-visible:ring-[#0f6b4f]",
  secondary:
    "bg-[#b8924a] text-white shadow-sm hover:bg-[#9d7a38] focus-visible:ring-[#b8924a]",
  outline:
    "border border-[#c9d3cf] bg-white text-[#123044] hover:border-[#b8924a] hover:text-[#0f6b4f] focus-visible:ring-[#b8924a]",
  ghost:
    "text-[#123044] hover:bg-[#eef4f1] focus-visible:ring-[#0f6b4f]",
};

export function ButtonLink({
  href,
  children,
  icon: Icon,
  variant = "primary",
  className = "",
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-5 py-3 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${variants[variant]} ${className}`}
    >
      {Icon ? <Icon className="h-4 w-4" aria-hidden="true" /> : null}
      {children}
    </Link>
  );
}
