"use client"

import Image from "next/image"
import { useLanguage } from "@/lib/i18n"
import { Tag } from "@/components/project/ProjectUI"

export default function JazzMiddelheimPage() {
  const { t } = useLanguage()
  return (
    <main className="max-w-7xl mx-auto px-6 pb-20">

      {/* 01 — HEADER */}
      <section className="grid md:grid-cols-[29.3%_70.7%] gap-16 items-start">

        {/* LEFT: IMAGE */}
        <div>
          <Image
            src="/images/lopend_jazz.png"
            alt="Jazz Middelheim posterontwerp"
            width={500}
            height={600}
            className="w-full object-contain"
          />
        </div>

        {/* RIGHT: TITLE + INTRO */}
        <div className="flex flex-col gap-4 max-w-2xl">

          <h1 className="text-4xl font-bold leading-tight">
            {t("Posterontwerp voor Jazz Middelheim", "Poster design for Jazz Middelheim")}
          </h1>

          <p className="text-xs tracking-widest uppercase text-gray-500">
            {t("Posterontwerp / Experimenteel ontwerp", "Poster design / Experimental design")}
          </p>

          <p className="text-gray-700 leading-relaxed">
            {t(
              "Deze opdracht draait om experimenteel ontwerp; niet van tevoren een concreet concept uitdenken maar gewoon aan de slag gaan, dingen proberen en zien of er mooie visuals uitkomen.",
              "This assignment is all about experimental design: not working out a concrete concept beforehand, but simply getting started, trying things out and seeing what visuals come out of it."
            )}
          </p>

          <p className="text-gray-700 leading-relaxed">
            {t(
              "Uiteindelijk is er voor deze opdracht niet alleen een statische poster uitgewerkt, maar ook een interactieve poster, compleet met visuele briefing voor een technisch developer.",
              "In the end, this assignment resulted not just in a static poster, but also an interactive poster, complete with a visual briefing for a technical developer."
            )}
          </p>

          <div className="flex flex-wrap gap-2 mt-2">
            <Tag>{t("Posterontwerp", "Poster design")}</Tag>
            <Tag>{t("Experimenteel ontwerp", "Experimental design")}</Tag>
          </div>

        </div>

      </section>

    </main>
  )
}
