const AZOBE_EN = "https://en.wikipedia.org/wiki/Lophira_alata";
const BANKIRAI_EN = "https://en.wikipedia.org/wiki/Shorea";

const en = {
    card: {
        title: "Deck",
        description: "A new balcony deck to replace one that had rotted through.",
        specs: [
            { label: "Size", value: "4.2 × 2.3 m" },
            { label: "Frame", value: "Azobe" },
            { label: "Slats", value: "Bankirai" },
        ],
    },
    title: "Building a New Deck: Lessons From My First Big Project",
    paragraphs: [
        "When you move into a new house, there's always a list of things that need fixing. Sometimes they're small: a squeaky door, a dripping tap. In my case, one item on that list was hard to miss: the deck.",
    ],
    sections: [
        {
            title: "Out with the old",
            paragraphs: [
                "It didn't take long to see that the old deck had to go. The wood was completely rotten, well past the point where repairs or a fresh coat of oil would help. There was nothing to salvage, so the only option was to tear it out and build a new one from scratch.",
            ],
        },
        {
            title: "Choosing the wood",
            paragraphs: [
                "A deck lives outside all year, so the choice of wood matters a lot. After doing some research, I settled on two tropical hardwoods:",
                `- **[Azobe](${AZOBE_EN})** for the supporting structure\n- **[Bankirai](${BANKIRAI_EN})** for the deck slats`,
                "I picked these because both are well suited to outdoor use and hold up well against the weather. With proper care, they should keep the deck in good shape for many years to come.",
            ],
        },
        {
            title: "Playing it safe (maybe too safe)",
            paragraphs: [
                "This was my first large-scale project, and I didn't want to take any chances. To make sure the deck would be solid, I decided to err on the side of caution and doubled up all the struts.",
                "Looking back, that probably wasn't the most cost-effective call. The structure is certainly sturdy, but I likely spent more on wood than I needed to. It's a lesson I'll take into the next project: over-engineering feels safe, but it comes at a price.",
            ],
        },
        {
            title: "Wrapping up",
            paragraphs: [
                "The old, rotten deck is gone, and in its place is a new one built from wood that should last. And along the way I learned something about balancing caution against budget, which will come in handy for whatever I build next.",
            ],
        },
    ],
};

const nl: typeof en = {
    card: {
        title: "Terras",
        description: "Een nieuw balkonterras ter vervanging van het oude, dat helemaal verrot was.",
        specs: [
            { label: "Afmeting", value: "4,2 × 2,3 m" },
            { label: "Frame", value: "Azobe" },
            { label: "Planken", value: "Bankirai" },
        ],
    },
    title: "Een nieuw terras bouwen: lessen uit mijn eerste grote project",
    paragraphs: [
        "Als je in een nieuw huis trekt, is er altijd een lijst met dingen die gerepareerd moeten worden. Soms zijn het kleine dingen: een piepende deur, een druppelende kraan. In mijn geval was één punt op die lijst moeilijk te missen: het terras.",
    ],
    sections: [
        {
            title: "Weg met het oude",
            paragraphs: [
                "Al snel was duidelijk dat het oude terras weg moest. Het hout was helemaal verrot, en reparaties of een nieuwe laag olie hadden allang geen zin meer. Er viel niets meer te redden, dus de enige optie was het terras slopen en helemaal opnieuw beginnen.",
            ],
        },
        {
            title: "De houtkeuze",
            paragraphs: [
                "Een terras ligt het hele jaar buiten, dus de houtkeuze is erg belangrijk. Na wat onderzoek koos ik twee tropische hardhoutsoorten:",
                "- **[Azobé](https://nl.wikipedia.org/wiki/Azobé)** voor de draagconstructie\n- **[Bankirai](https://nl.wikipedia.org/wiki/Bangkirai)** voor de terrasplanken",
                "Ik koos deze soorten omdat ze allebei geschikt zijn voor buiten en goed tegen weer en wind kunnen. Met goed onderhoud blijft het terras er nog vele jaren goed bij liggen.",
            ],
        },
        {
            title: "Op safe spelen (misschien te veel)",
            paragraphs: [
                "Dit was mijn eerste grote project en ik wilde geen risico nemen. Om zeker te weten dat het terras stevig zou zijn, nam ik het zekere voor het onzekere en verdubbelde ik alle balken.",
                "Achteraf gezien was dat waarschijnlijk niet de meest kostenbewuste keuze. De constructie is zeker stevig, maar ik heb vermoedelijk meer aan hout uitgegeven dan nodig was. Die les neem ik mee naar het volgende project: iets zwaarder bouwen dan nodig voelt veilig, maar het heeft een prijs.",
            ],
        },
        {
            title: "Tot slot",
            paragraphs: [
                "Het oude, verrotte terras is weg en er ligt nu een nieuw terras, van hout dat lang mee moet gaan. Onderweg heb ik iets geleerd over de balans tussen voorzichtigheid en budget, en dat komt vast van pas bij wat ik hierna ga bouwen.",
            ],
        },
    ],
};

export const strings = { en, nl };
