"use client";

import Link from "next/link";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import { SEO_DATA } from "@/lib/seed-data";
import { cn } from "@/lib/cn";

export type BreadcrumbItem = {
  label: string;
  href?: string;
};

interface Props {
  items: BreadcrumbItem[];
  className?: string;
}

export default function Breadcrumb({ items, className }: Props) {
  if (items.length < 2) return null;

  const jsonItems = items.map((item) => {
    const path = item.href || "/";
    const url = path.startsWith("http")
      ? path
      : `${SEO_DATA.canonicalBase}${path}`;
    return { name: item.label, url };
  });

  return (
    <>
      <BreadcrumbJsonLd items={jsonItems} />
      <nav aria-label="Breadcrumb" className={cn("text-sm", className)}>
        <ol className="flex flex-wrap items-center gap-1.5 text-muted-foreground">
          {items.map((item, index) => {
            const isLast = index === items.length - 1;
            return (
              <li key={`${item.label}-${index}`} className="inline-flex items-center gap-1.5">
                {index > 0 && (
                  <span aria-hidden className="text-border">
                    /
                  </span>
                )}
                {isLast || !item.href ? (
                  <span
                    className="font-medium text-foreground"
                    aria-current={isLast ? "page" : undefined}
                  >
                    {item.label}
                  </span>
                ) : (
                  <Link
                    href={item.href}
                    className="-my-3 inline-flex min-h-11 items-center hover:text-foreground transition-colors"
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
