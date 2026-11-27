"use client"

import { useEffect, useState } from "react"
import { useLanguage } from "@/lib/i18n"
import { SectionHeading, Tag } from "@/components/project/ProjectUI"
import { Globe } from "lucide-react"

const INTERIOR_PHOTOS = [
  "/images/FLYING FISH_interieur1.jpg",
  "/images/FLYING FISH_interieur2.jpg",
  "/images/FLYING FISH_interieur3.jpg",
  "/images/FLYING FISH_interieur4.jpg",
  "/images/FLYING FISH_interieur5.jpg",
  "/images/FLYING FISH_interieur6.jpg",
]

const BEET_WEBSITE_URL = "https://www.beetvishandel.nl/"

function InteriorSlideshow() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % INTERIOR_PHOTOS.length)
    }, 3000)
    return () => clearInterval(id)
  }, [])

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={INTERIOR_PHOTOS[index]}
      alt="BEET interieurfoto"
      className="w-full h-auto md:w-full md:h-full object-contain"
    />
  )
}

export default function BeetPage() {
  const { t } = useLanguage()
  return (
    <main className="max-w-7xl mx-auto px-6 pb-20">

      {/* 01 — HEADER */}
      <section className="grid md:grid-cols-[29.3%_70.7%] gap-16 items-start">

        {/* LEFT: IMAGE */}
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/FLYING-FISH.gif"
            alt="BEET Vishandel illustraties"
            className="w-full object-contain"
          />
        </div>

        {/* RIGHT: TITLE + INTRO */}
        <div className="flex flex-col gap-4 max-w-2xl">

          <h1 className="text-4xl font-bold leading-tight">
            {t("Illustraties voor BEET Vishandel", "Illustrations for BEET Vishandel")}
          </h1>

          <p className="text-xs tracking-widest uppercase text-gray-500">
            {t("Illustratie / Productontwerp", "Illustration / Product design")}
          </p>

          <p className="text-gray-700 leading-relaxed">
            {t(
              "BEET is een online shop die handelt in decoratieve, keramieke vissen. Deze worden handgemaakt in Italië en dit proces kan daarom nog wel eens op zich laten wachten, om deze reden wil BEET ook makkelijker produceerbare producten gaan verkopen. De eerste stap is de juiste stijl vinden, illustraties en artworks maken, de volgende stap is productie.",
              "BEET is an online shop selling decorative ceramic fish. These are handmade in Italy, so the process can sometimes take a while — which is why BEET also wants to start selling products that are easier to produce. The first step is finding the right style and creating illustrations and artwork, the next step is production."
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

          {/* VAN SCHETS TOT POSTER */}
          <div className="flex flex-col gap-4 mt-4">

            <SectionHeading title={t("Van schets tot poster", "From sketch to poster")} />

            <p className="text-gray-700 leading-relaxed">
              {t(
                "Het proces begon op papier: met de hand getekende visillustraties, geïnspireerd op de keramieken vissen die BEET verkoopt. Deze schetsen zijn vervolgens gedigitaliseerd en uitgewerkt tot volwaardige product artworks, met oog voor kleur, lijnvoering en herkenbaarheid van het merk.",
                "The process started on paper: hand-drawn fish illustrations, inspired by the ceramic fish BEET sells. These sketches were then digitised and developed into full product artworks, with an eye for colour, linework and brand recognisability."
              )}
            </p>

            <p className="text-gray-700 leading-relaxed">
              {t(
                "Vanuit deze artworks zijn de eerste posters ontstaan, die inmiddels gelanceerd zijn op de website van BEET.",
                "From these artworks the first posters were created, which have since launched on BEET's website."
              )}
            </p>

          </div>

        </div>

      </section>

      {/* 02 — IN DE PRAKTIJK */}
      <section className="mt-16">

        <SectionHeading title={t("In de praktijk", "In the interior")} />

        <p className="text-gray-700 leading-relaxed mb-8">
          {t(
            "De posters zijn niet alleen digitaal te bewonderen; onderstaande foto's laten zien hoe de illustraties ogen in een echte woonomgeving.",
            "The posters aren't just meant to be admired digitally — the photos below show how the illustrations look in a real living space."
          )}
        </p>

        <div className="flex flex-col md:flex-row gap-6 w-full">
          <div className="flex-1 md:h-96 flex items-center justify-center bg-gray-50 rounded-lg overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/BEET_banner.png"
              alt="BEET Vishandel banner"
              className="w-full h-auto md:w-full md:h-full object-contain"
            />
          </div>
          <div className="flex-1 md:h-96 flex items-center justify-center bg-gray-50 rounded-lg overflow-hidden">
            <InteriorSlideshow />
          </div>
        </div>

        {/* WEBSITE LINK */}
        <div className="flex items-center gap-3 mt-8">

          <p className="text-[15.4px] text-gray-700">
            {t("Psst, bekijk de posters ook eens op de website!", "Psst, check out the posters on the website too!")}
          </p>

          <a href={BEET_WEBSITE_URL} target="_blank" rel="noopener noreferrer">
            <Globe className="w-8 h-8 text-gray-700 hover:scale-110 transition" />
          </a>

        </div>

      </section>

      {/* 03 — NOG IN ONTWIKKELING */}
      <section className="mt-16 max-w-3xl">

        <SectionHeading title={t("Nog in ontwikkeling", "Still in development")} />

        <p className="text-gray-700 leading-relaxed">
          {t(
            "Dit project is nog niet afgerond. Naast de posters worden de illustraties op dit moment doorontwikkeld naar een bredere productlijn: er komen nog mokken, kussens, boekenleggers en poefjes aan, allemaal voorzien van dezelfde visillustraties.",
            "This project isn't finished yet. Besides the posters, the illustrations are currently being developed into a wider product line: mugs, pillows, bookmarks and poufs are still to come, all featuring the same fish illustrations."
          )}
        </p>

      </section>

    </main>
  )
}
