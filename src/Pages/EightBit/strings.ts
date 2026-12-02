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
            { label: "Bouw", value: "Breadboard" },
            { label: "Elektronica", value: "74-serie chips" },
        ],
    },
    title: "8-bit breadboardcomputer",
    paragraphs: [
        `Een paar jaar geleden kwam ik een **[YouTube-playlist van Ben Eater](${YOUTUBE})** tegen over het bouwen van een CPU op een breadboard, en de projecten fascineerden me\n
        Omdat ik het grootste deel van mijn werkdagen als front-end developer met TypeScript werk, en daarvoor met C#, was het interessant om te leren hoe een CPU 'van binnenuit' werkt, bij wijze van spreken`,
        `Ik ging de onderdelen op zijn **[site](${BENSITE})** langs en besloot ze zelf in te kopen`,
        "Ben is een heel goede leraar en ik heb veel geleerd tijdens het bouwen van dit project",
    ],
    secondTitle: "Niet elk project lukt",
    paragraphs2: [
        `Omdat ik de onderdelen zelf inkocht, ontdekte ik al snel dat er verschillen zijn tussen de verschillende typen 74xx-chips\n
        Ik had een probleem met de teller dat ik maar niet opgelost kreeg, en uiteindelijk besloot ik ermee te stoppen en door te gaan met een nieuw project: een 6502-computer`,
    ],
    computerAlt: "De 8-bitcomputer op breadboards",
    moduleAlt: "Module van de 8-bitcomputer",
};

export const strings = { en, nl };
