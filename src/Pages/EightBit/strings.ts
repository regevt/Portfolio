const YOUTUBE = "https://youtube.com/playlist?list=PLowKtXNTBypGqImE405J2565dvjafglHU&si=hOWY6PYEeZXtooxN"
const BENSITE = "https://eater.net/8bit"
const en = {
    card: {
        title: "8-bit computer",
        description: "A breadboard computer built from logic chips, one module at a time.",
        specs: [
            { label: "Build", value: "Breadboard" },
            { label: "Electronics", value: "74-series chips" },
        ],
    },
    title: "8-bit breadboard computer",
    paragraphs: [
        `A few years back I came a pone a **[YouTube playlist by Ben Eater](${YOUTUBE})** about creating a CPU on a breadboard, the projects looked fascinating to me\n
        considering I spent most of my working days as a front end with typescript and before that C# it was interesting to learn how the cpu works 'from the inside' so to speak`,
        `I went over the parts on the **[site](${BENSITE})** and decided to source them myself`,
        "Ben is a very good teacher and I learned a lot during the making of the project",
    ],
    secondTitle: "Not all projects succeeds",
    paragraphs2: [
        `Because I decided to source the parts myself I discoverd quickly that there are differences between different types of 74xx chips\n
        I had an issue with the counter that I just did not managed to solve and in the end I decided to call it quit and move to a new project, a 6502 computer`,
    ],
    computerAlt: "The 8-bit computer on breadboards",
    moduleAlt: "Module of the 8-bit computer",
};

const nl: typeof en = {
    card: {
        title: "8-bitcomputer",
        description: "Een breadboardcomputer van logische chips, module voor module gebouwd.",
        specs: [
            { label: "Logica", value: "74-serie chips" },
            { label: "Uitvoer", value: "7-segmentdisplay" },
        ],
    },
    title: "8-bit breadboardcomputer",
    paragraphs: [
        "[Placeholder: hoe je met een 8-bitcomputer begon, en welke modules hij heeft.]",
        "[Placeholder: de moeilijkste module om werkend te krijgen, en wat je daarvan leerde.]",
    ],
    secondTitle: "Not all projects succeeds",
    paragraphs2: [],
    computerAlt: "De 8-bitcomputer op breadboards",
    moduleAlt: "Module van de 8-bitcomputer",
};

export const strings = { en, nl };
