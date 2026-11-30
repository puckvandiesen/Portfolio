"use client"

import { useEffect, useState } from "react"
import { useLanguage } from "@/lib/i18n"
import { SectionHeading, Tag } from "@/components/project/ProjectUI"

const LOGO_VARIATIONS = [
  "/images/mme_logo1.jpg",
  "/images/mme_logo2.jpg",
  "/images/mme_logo3.jpg",
  "/images/mme_logo4.jpg",
  "/images/mme_logo5.jpg",
]

function LogoSlideshow() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % LOGO_VARIATIONS.length)
    }, 1000)
    return () => clearInterval(id)
  }, [])

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={LOGO_VARIATIONS[index]}
      alt="Logovariatie Fontys Minor Motorsport Engineering"
      className="w-full h-full object-contain rounded-lg"
    />
  )
}

export default function MmePage() {
  const { t } = useLanguage()
  return (
    <main className="max-w-7xl mx-auto px-6 pb-20">

      {/* 01 — HEADER */}
      <section className="grid md:grid-cols-[37%_63%] gap-16">

        {/* LEFT: THUMBNAIL */}
        <div className="h-full flex">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/MME_logo.jpg"
            alt="Fontys Minor Motorsport Engineering"
            className="w-full h-full object-contain rounded-lg"
          />
        </div>

        {/* RIGHT: TITLE + INTRO */}
        <div className="flex flex-col gap-4 max-w-2xl">

          <h1 className="text-4xl font-bold leading-tight">
            {t("Fontys Minor Motorsport Engineering", "Fontys Minor Motorsport Engineering")}
          </h1>

          <p className="text-xs tracking-widest uppercase text-gray-500">
            {t("Freelance / Branding & Livery design", "Freelance / Branding & Livery design")}
          </p>

          <p className="text-gray-700 leading-relaxed">
            {t(
              "Ik doe freelance werk voor de Fontys minor Motorsport Engineering. De afgelopen 4 jaar heb ik hier verschillende werkzaamheden voor uitgevoerd, de meest noemenswaardige hiervan zijn de rebranding en de race car livery.",
              "I do freelance work for the Fontys minor Motorsport Engineering. Over the past 4 years I've carried out various tasks for them, the most notable of which are the rebranding and the race car livery."
            )}
          </p>

          <div className="flex flex-wrap gap-2 mt-2">
            <Tag>{t("Branding", "Branding")}</Tag>
            <Tag>{t("Livery design", "Livery design")}</Tag>
            <Tag>{t("Freelance", "Freelance")}</Tag>
          </div>

        </div>

      </section>

      {/* 02 — REBRANDING */}
      <section className="mt-16">

        <SectionHeading title={t("Rebranding", "Rebranding")} />

        <div className="grid md:grid-cols-[40%_60%] gap-16 mt-4">

          {/* LEFT: LOGO SLIDESHOW */}
          <div className="h-full flex">
            <LogoSlideshow />
          </div>

          {/* RIGHT: TEXT */}
          <div className="flex flex-col justify-center gap-4">
            <p className="text-gray-700 leading-relaxed">
              {t(
                "Voor deze opdracht wilden ze een rebranding om de minor een frisser imago te geven. Het moest wel nog steeds herkenbaar blijven, dus niet te veel afwijken van het origineel, maar ook voldoen aan de eisen van Fontys.",
                "For this assignment they wanted a rebrand to give the minor a fresher image. It still had to stay recognisable, so not stray too far from the original, while also meeting Fontys' requirements."
              )}
            </p>
          </div>

        </div>

      </section>

      {/* 03 — RACE CAR LIVERY */}
      <section className="mt-16">

        <SectionHeading title={t("Race car livery", "Race car livery")} />

        <div className="grid md:grid-cols-[40%_60%] gap-16 mt-4">

          {/* LEFT: TEXT */}
          <div className="flex flex-col justify-center gap-4">
            <p className="text-gray-700 leading-relaxed">
              {t(
                "De minor racet mee met de Mazda MX-5 Cup. In het seizoen van 2023 heb ik de livery voor de auto's ontworpen, waarbij ik rekening heb gehouden met het overbrengen van de uitstraling van de minor, maar ook met de juiste plaatsing van de sponsoren.",
                "The minor competes in the Mazda MX-5 Cup. In the 2023 season I designed the livery for the cars, taking into account both conveying the minor's look and feel and the correct placement of the sponsors."
              )}
            </p>
          </div>

          {/* RIGHT: LIVERY IMAGE */}
          <div className="h-full flex">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/livery.jpg"
              alt="Race car livery voor de Mazda MX-5 Cup"
              className="w-full h-full object-contain rounded-lg"
            />
          </div>

        </div>

      </section>

    </main>
  )
}
