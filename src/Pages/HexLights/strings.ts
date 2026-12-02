const AMAZON = "https://www.amazon.nl/-/en/dp/B07N2VBTKF"
const Nanoleaf = "https://nanoleaf.me/en-eu/products/nanoleaf-shapes-starter-kits?variant=46040756879594"

const en = {
    card: {
        title: "Hex light panels",
        description: "Hexagon wall lights, designed in CAD and printed to snap together.",
        specs: [
            { label: "Lights", value: "Reused Halloween LEDs" },
            { label: "Tiles", value: "3D printed" },
        ],
    },
    title: "From Pumpkin Lights to Hexagon Wall Lights",
    paragraphs: [
        "Some projects start with a plan. This one started with a box of disappointing Halloween decorations.",
    ],
    sections: [
        {
            title: "A spooky letdown",
            paragraphs: [
                `For last Halloween, we bought [these LED lights](${AMAZON}) to put inside our pumpkins. On paper they were perfect. In practice, they were terrible. The batteries lasted only a single night, and the water sealing left a lot to be desired.`,
                "After that, it was obvious we'd never use them for pumpkins again. But throwing them away felt like a waste, and a pile of small LEDs is exactly the kind of thing a maker can't resist.",
            ],
        },
        {
            title: "Inspired by Nanoleaf",
            paragraphs: [
                `Before picking up the soldering iron, I needed a plan for what the lights would become. I designed a set of hexagonal panels inspired by the [Nanoleaf Elements](${Nanoleaf}), the modular wall lights that have become a favourite in gaming setups and living rooms alike.`,
                "I printed the fronts in transparent PETG with 100% infill. Solid infill lets the light pass through evenly, so each hex glows instead of showing off the printed pattern inside.",
            ],
        },
        {
            title: "Giving the LEDs a second life",
            paragraphs: [
                "With the design ready, I took every one of the lights apart. Then I soldered all the positives together and all the negatives together, and added a barrel jack. No more batteries dying after one night: now the whole set runs from a single power supply.",
            ],
        },
        {
            title: "Waste not, want not",
            paragraphs: [
                "What started as a failed Halloween purchase is now something we actually enjoy using. There's something especially satisfying about rescuing a product that was headed for the bin and turning it into something better than it ever was.",
            ],
        },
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
            { label: "Licht", value: "Hergebruikte Halloweenleds" },
            { label: "Tegels", value: "3D-geprint" },
        ],
    },
    title: "Van pompoenlampjes naar zeshoekige wandlampen",
    paragraphs: [
        "Sommige projecten beginnen met een plan. Dit project begon met een doos teleurstellende Halloweenversiering.",
    ],
    sections: [
        {
            title: "Een griezelige tegenvaller",
            paragraphs: [
                `Voor afgelopen Halloween kochten we [deze ledlampjes](${AMAZON}) om in onze pompoenen te zetten. Op papier waren ze perfect. In de praktijk waren ze verschrikkelijk. De batterijen gingen maar één nacht mee en de waterdichtheid liet veel te wensen over.`,
                "Daarna was het duidelijk dat we ze nooit meer voor pompoenen zouden gebruiken. Maar weggooien voelde als verspilling, en een stapel kleine leds is precies het soort spul waar een maker geen weerstand aan kan bieden.",
            ],
        },
        {
            title: "Geïnspireerd door Nanoleaf",
            paragraphs: [
                `Voordat ik de soldeerbout pakte, had ik een plan nodig voor wat de lampjes zouden worden. Ik ontwierp een set zeshoekige panelen, geïnspireerd op de [Nanoleaf Elements](${Nanoleaf}), de modulaire wandlampen die zowel in gamesetups als in woonkamers favoriet zijn geworden.`,
                "De voorkanten printte ik in transparant PETG met 100% infill. Door de massieve infill komt het licht er gelijkmatig doorheen, zodat elke zeshoek gloeit in plaats van dat je het geprinte patroon binnenin ziet.",
            ],
        },
        {
            title: "Een tweede leven voor de leds",
            paragraphs: [
                "Toen het ontwerp klaar was, haalde ik alle lampjes uit elkaar. Daarna soldeerde ik alle pluspolen aan elkaar en alle minpolen aan elkaar, en voegde ik een DC-aansluiting (barrel jack) toe. Geen batterijen meer die na één nacht leeg zijn: de hele set werkt nu op één voeding.",
            ],
        },
        {
            title: "Zonde om weg te gooien",
            paragraphs: [
                "Wat begon als een mislukte Halloweenaankoop is nu iets wat we echt met plezier gebruiken. Het geeft extra voldoening om een product te redden dat bijna in de prullenbak lag, en er iets beters van te maken dan het ooit was.",
            ],
        },
    ],
    animationAlt: "De zeshoekige panelen die van kleur veranderen",
    litAlt: "De zeshoekige panelen verlicht",
    panelAlt: "Zeshoekig paneel",
};

export const strings = { en, nl };
