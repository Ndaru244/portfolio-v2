"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

const HASH_MAP: Record<string, string> = {
  "#about": "/about",
  "#contact": "/contact",
  "#experience": "/about#experience",
};

export default function HashRedirect() {
  const router = useRouter();

  useEffect(() => {
    const hash = window.location.hash;
    if (!hash) return;

    if (hash === "#projects" || hash === "#skills") {
      try {
        const track = localStorage.getItem("portfolio_track");
        if (track === "design" || track === "engineering") {
          router.replace(`/${track}`);
          return;
        }
      } catch {
        // ignore
      }
      router.replace(hash === "#projects" ? "/design" : "/about");
      return;
    }

    const target = HASH_MAP[hash];
    if (target) router.replace(target);
  }, [router]);

  return null;
}
