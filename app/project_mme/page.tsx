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
      className="h-auto object-contain rounded-lg"
      style={{ width: "80%" }}
    />
  )
}

export default function MmePage() {
  const { t } = useLanguage()
  return (
    <main className="max-w-7xl mx-auto px-6 pb-20">

      {/* 01 — HEADER */}
      <section className="grid md:grid-cols-[48%_52%] gap-16">

        {/* LEFT: THUMBNAIL */}
        <div className="h-full flex items-center justify-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/MME_logo.jpg"
            alt="Fontys Minor Motorsport Engineering"
            className="h-auto object-contain rounded-lg"
            style={{ width: "70%" }}
          />
        </div>

        {/* RIGHT: TITLE + INTRO */}
        <div className="flex flex-col gap-4 max-w-md">

          <h1 className="text-4xl font-bold leading-tight">
            {t("Fontys Minor Motorsport Engineering", "Fontys Minor Motorsport Engineering")}
          </h1>

          <p className="text-xs tracking-widest uppercase text-gray-500">
            {t("Freelance / Branding & Livery design", "Freelance / Branding & Livery design")}
          </p>

          <p className="text-gray-700 leading-relaxed">
            {t(
              "Ik doe freelance werk voor de Fontys minor Motorsport Engineering. De afgelopen 4 jaar heb ik hier verschillende werkzaamheden voor uitgevoerd, van kleine huisstijlaanpassingen tot grotere ontwerptrajecten. De twee meest noemenswaardige opdrachten hiervan zijn de rebranding van de minor en het ontwerp van de race car livery, beide verderop op deze pagina te zien.",
              "I do freelance work for the Fontys minor Motorsport Engineering. Over the past 4 years I've carried out various tasks for them, ranging from small brand-identity tweaks to larger design projects. The two most notable of these are the minor's rebranding and the race car livery design, both shown further down this page."
            )}
          </p>

          <div className="flex flex-wrap gap-2 mt-2">
            <Tag>{t("Branding", "Branding")}</Tag>
            <Tag>{t("Livery design", "Livery design")}</Tag>
            <Tag>{t("Freelance", "Freelance")}</Tag>
          </div>

          <p className="text-gray-700 leading-relaxed">
            {t(
              "Doordat ik al jarenlang bij dit team betrokken ben, ken ik de visuele identiteit en de wensen van de opdrachtgever goed. Dat maakt het makkelijker om elk nieuw project soepel te laten aansluiten op wat er al staat.",
              "Having been involved with this team for years, I know the visual identity and the client's preferences well. That makes it easier for every new project to fit smoothly with what's already there."
            )}
          </p>

        </div>

      </section>

      {/* 02 — REBRANDING */}
      <section className="mt-16">

        <div className="grid md:grid-cols-[40%_60%] gap-16">

          {/* LEFT: TITLE + TEXT */}
          <div className="flex flex-col gap-4">

            <SectionHeading title={t("Rebranding", "Rebranding")} />

            <p className="text-gray-700 leading-relaxed">
              {t(
                "Voor deze opdracht wilden ze een rebranding om de minor een frisser imago te geven. Het moest wel nog steeds herkenbaar blijven, dus niet te veel afwijken van het origineel, maar ook voldoen aan de eisen van Fontys.",
                "For this assignment they wanted a rebrand to give the minor a fresher image. It still had to stay recognisable, so not stray too far from the original, while also meeting Fontys' requirements."
              )}
            </p>

            <p className="text-gray-700 leading-relaxed">
              {t(
                "Via verschillende logovariaties heb ik samen met het team gekeken welke richting het beste aansloot bij zowel de uitstraling van de minor als de huisstijlregels van de hogeschool. Uiteindelijk is er een logo gekozen dat strakker en moderner oogt, maar nog altijd direct te herkennen is als Motorsport Engineering.",
                "Through several logo variations, the team and I explored which direction best suited both the minor's look and feel and the university's brand guidelines. In the end a logo was chosen that looks sleeker and more modern, while still being instantly recognisable as Motorsport Engineering."
              )}
            </p>

          </div>

          {/* RIGHT: LOGO SLIDESHOW */}
          <div className="h-full flex items-center justify-center">
            <LogoSlideshow />
          </div>

        </div>

      </section>

      {/* 03 — RACE CAR LIVERY */}
      <section className="mt-16">

        <div className="grid md:grid-cols-[40%_60%] gap-16">

          {/* LEFT: LIVERY IMAGE */}
          <div className="h-full flex">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/livery.jpg"
              alt="Race car livery voor de Mazda MX-5 Cup"
              className="w-full h-full object-contain rounded-lg"
            />
          </div>

          {/* RIGHT: TITLE + TEXT */}
          <div className="flex flex-col gap-4">

            <SectionHeading title={t("Race car livery", "Race car livery")} />

            <p className="text-gray-700 leading-relaxed">
              {t(
                "De minor racet mee met de Mazda MX-5 Cup. In het seizoen van 2023 heb ik de livery voor de auto's ontworpen, waarbij ik rekening heb gehouden met het overbrengen van de uitstraling van de minor, maar ook met de juiste plaatsing van de sponsoren.",
                "The minor competes in the Mazda MX-5 Cup. In the 2023 season I designed the livery for the cars, taking into account both conveying the minor's look and feel and the correct placement of the sponsors."
              )}
            </p>

            <p className="text-gray-700 leading-relaxed">
              {t(
                "Dit betekende puzzelen met de beschikbare oppervlaktes van de auto: elke sponsor moest voldoende zichtbaarheid krijgen zonder dat het geheel rommelig aanvoelde, en de kleuren en vormen moesten blijven passen bij de rest van de huisstijl van de minor.",
                "That meant puzzling with the car's available surfaces: every sponsor needed enough visibility without the whole thing feeling cluttered, while the colours and shapes still had to fit the rest of the minor's brand identity."
              )}
            </p>

          </div>

        </div>

      </section>

    </main>
  )
}
