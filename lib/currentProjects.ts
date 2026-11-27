export type CurrentProject = {
  title: { nl: string; en: string }
  text: { nl: string[]; en: string[] }
  tags: { nl: string; en: string }[]
  orientation: "landscape" | "portrait"
  images: string[]
}

// Pas deze lijst aan om lopende projecten toe te voegen of te verwijderen.
// Laat "images" leeg (images: []) om een placeholder te tonen totdat er
// echte afbeeldingen zijn. "text" is een lijst van alinea's.
export const CURRENT_PROJECTS: CurrentProject[] = [
  {
    title: { nl: "'Uncanny' Publicatieontwerp", en: "'Uncanny' Publication design" },
    text: {
      nl: [
        "Een van mijn afstudeerprojecten waar ik momenteel aan werk, samen met de hele klas maken we een experimentele, visuele publicatie rondom het thema 'uncanny'. Individueel verzorgen we 8 visuele spreads rondom een gegeven emotie, in mijn geval 'woede', gezamenlijk maken we beslissingen rondom formaat, papiertype, afwerking en binding.",
      ],
      en: [
        "One of the graduation projects I'm currently working on — together with the whole class, we're making an experimental, visual publication around the theme 'uncanny'. Individually we each create 8 visual spreads around a given emotion, in my case 'anger'; together we make decisions about format, paper type, finishing and binding.",
      ],
    },
    tags: [
      { nl: "Publicatieontwerp", en: "Publication design" },
      { nl: "Experimenteel ontwerp", en: "Experimental design" },
    ],
    orientation: "portrait",
    images: [],
  },
]
