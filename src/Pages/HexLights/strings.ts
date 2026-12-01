const AMAZON = "https://www.amazon.nl/-/en/dp/B07N2VBTKF"
const Nanoleaf = "https://nanoleaf.me/en-eu/products/nanoleaf-shapes-starter-kits?variant=46040756879594"

const en = {
    card: {
        title: "Hex light panels",
        description: "Hexagon wall lights, designed in CAD and printed to snap together.",
        specs: [
            { label: "Lights", value: "Addressable LEDs" },
            { label: "Tiles", value: "3D printed" },
        ],
    },
    title: "Hex light panels",
    paragraphs: [
        `For previews Hollowing we bought **[this led's](${AMAZON}) to put in the pumpkins for decoration, 
        the lights ware **terrible**, the batteries lasts only one night and the water sill was lacking.\n
        giving that it was obvious we will not use them again.`,
        `I dismantled all of then, soldered all the negatives and positives together and added a barrel jack.\n
        I designed the hexes to look like **[Nanoleaf Elements](${Nanoleaf})**, the front was printed with transparent PETG with 100% infill`,
    ],
    animationAlt: "The hex panels changing colour",
    litAlt: "The hex panels lit up",
    panelAlt: "Hex panel",
};

const nl: typeof en = {
    card: {
        title: "Zeshoekige lichtpanelen",
        description: "Zeshoekige wandlampen, ontworpen in CAD en geprint om in elkaar te klikken.",
        specs: [
            { label: "Licht", value: "Adresseerbare leds" },
            { label: "Tegels", value: "3D-geprint" },
        ],
    },
    title: "Zeshoekige lichtpanelen",
    paragraphs: [
        "[Placeholder: wat je inspireerde voor de panelen, en hoeveel tegels het zijn.]",
        "[Placeholder: hoe de tegels met elkaar verbonden zijn, en hoe je de leds aanstuurt.]",
    ],
    animationAlt: "De zeshoekige panelen die van kleur veranderen",
    litAlt: "De zeshoekige panelen verlicht",
    panelAlt: "Zeshoekig paneel",
};

export const strings = { en, nl };
