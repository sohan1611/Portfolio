"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

const destinations = new Map([
  ["#about", "/about/#about"],
  ["#education", "/about/#education"],
  ["#skills", "/about/#skills"],
  ["#goals", "/now/"],
  ["#github", "/about/#github"],
  ["#projects", "/projects/"],
  ["#achievements", "/certifications/"],
  ["#resume", "/resume/"],
  ["#contact", "/contact/"],
  ["#highlights", "/"],
  ["#home", "/"],
]);

export function LegacyHomeHashes() {
  const router = useRouter();

  useEffect(() => {
    function redirectLegacyHash() {
      const destination = destinations.get(window.location.hash);
      if (destination) router.replace(destination);
    }

    redirectLegacyHash();
    window.addEventListener("hashchange", redirectLegacyHash);
    return () => window.removeEventListener("hashchange", redirectLegacyHash);
  }, [router]);

  return null;
}
