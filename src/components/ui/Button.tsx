import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "ghost" | "ink";

interface Props extends Omit<ComponentProps<"a">, "href"> {
  href: string;
  variant?: Variant;
  icon?: ReactNode;
  iconLeft?: ReactNode;
}

const isExternal = (href: string) => /^(https?:|mailto:|tel:)/.test(href);

export function ButtonLink({ href, variant = "primary", icon, iconLeft, className, children, ...rest }: Props) {
  const cls = cn("btn", `btn-${variant}`, className);
  const inner = (
    <>
      {iconLeft}
      <span>{children}</span>
      {icon}
    </>
  );
  if (isExternal(href)) {
    const newTab = href.startsWith("http");
    return (
      <a href={href} className={cls} {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...rest}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...rest}>
      {inner}
    </Link>
  );
}
