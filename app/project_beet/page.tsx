"use client"

import Image from "next/image"
import { useLanguage } from "@/lib/i18n"
import { Tag } from "@/components/project/ProjectUI"

export default function BeetPage() {
  const { t } = useLanguage()
  return (
    <main className="max-w-7xl mx-auto px-6 pb-20">

      {/* 01 — HEADER */}
      <section className="grid md:grid-cols-[29.3%_70.7%] gap-16 items-start">

        {/* LEFT: IMAGE */}
        <div>
          <Image
            src="/images/lopend_beet.jpeg"
            alt="Beet Vishandel illustraties"
            width={500}
            height={600}
            className="w-full object-contain"
          />
        </div>

        {/* RIGHT: TITLE + INTRO */}
        <div className="flex flex-col gap-4 max-w-2xl">

          <h1 className="text-4xl font-bold leading-tight">
            {t("Illustraties voor Beet Vishandel", "Illustrations for Beet Vishandel")}
          </h1>

          <p className="text-xs tracking-widest uppercase text-gray-500">
            {t("Illustratie / Productontwerp", "Illustration / Product design")}
          </p>

          <p className="text-gray-700 leading-relaxed">
            {t(
              "Beet is een online shop die handelt in decoratieve, keramieke vissen. Deze worden handgemaakt in Italië en dit proces kan daarom nog wel eens op zich laten wachten, om deze reden wil Beet ook makkelijker produceerbare producten gaan verkopen. De eerste stap is de juiste stijl vinden, illustraties en artworks maken, de volgende stap is productie.",
              "Beet is an online shop selling decorative ceramic fish. These are handmade in Italy, so the process can sometimes take a while — which is why Beet also wants to start selling products that are easier to produce. The first step is finding the right style and creating illustrations and artwork, the next step is production."
            )}
          </p>

          <p className="text-gray-700 leading-relaxed">
            {t(
              "Dit is een project vanuit mijn stageplek Studio Kluif.",
              "This is a project from my internship at Studio Kluif."
            )}
          </p>

          <div className="flex flex-wrap gap-2 mt-2">
            <Tag>{t("Illustratie", "Illustration")}</Tag>
            <Tag>{t("Productontwerp", "Product design")}</Tag>
          </div>

        </div>

      </section>

    </main>
  )
}
