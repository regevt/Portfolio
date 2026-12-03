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
    title: "The Breadboard CPU That Got Away",
    paragraphs: [
        `A few years ago I stumbled upon a [YouTube playlist by Ben Eater](${YOUTUBE}) about building a CPU on breadboards. I was hooked from the first video.`,
    ],
    sections: [
        {
            title: "A look under the hood",
            paragraphs: [
                "I've spent most of my working life as a front-end developer writing TypeScript, and before that C#. Those languages sit many layers above the hardware, so learning how a CPU works \"from the inside\", so to speak, was a real eye-opener.",
                `I went through the parts list on [Ben's site](${BENSITE}) and decided to source all the components myself rather than buy a kit. Ben is an excellent teacher, and I learned a lot while working through the build.`,
            ],
        },
        {
            title: "Not every project succeeds",
            paragraphs: [
                "Sourcing the parts myself was cheeper but came at a price. I quickly discovered that not all 74xx chips are the same: different types of the same chip can behave differently.",
                "In the end I ran into a problem with the counter that I just couldn't solve. After a lot of trying, I decided to call it quits and move on to a new project: a 6502 computer.",
            ],
        },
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
    title: "De breadboard-CPU die me ontglipte",
    paragraphs: [
        `Een paar jaar geleden stuitte ik op een [YouTube-playlist van Ben Eater](${YOUTUBE}) over het bouwen van een CPU op breadboards. Vanaf de eerste video was ik verkocht.`,
    ],
    sections: [
        {
            title: "Een kijkje onder de motorkap",
            paragraphs: [
                "Het grootste deel van mijn werkende leven ben ik front-end developer en schrijf ik TypeScript, en daarvoor C#. Die talen staan vele lagen boven de hardware, dus leren hoe een CPU \"van binnenuit\" werkt, om het zo te zeggen, was een echte eyeopener.",
                `Ik nam de onderdelenlijst op [de site van Ben](${BENSITE}) door en besloot alle onderdelen zelf bij elkaar te zoeken in plaats van een kit te kopen. Ben is een uitstekende leraar, en ik heb tijdens het bouwen veel geleerd.`,
            ],
        },
        {
            title: "Niet elk project lukt",
            paragraphs: [
                "De onderdelen zelf bij elkaar zoeken was goedkoper, maar het had ook een prijs. Ik ontdekte al snel dat niet alle 74xx-chips hetzelfde zijn: verschillende typen van dezelfde chip kunnen zich anders gedragen.",
                "Uiteindelijk liep ik tegen een probleem met de teller aan dat ik maar niet opgelost kreeg. Na veel proberen besloot ik ermee te stoppen en door te gaan met een nieuw project: een 6502-computer.",
            ],
        },
    ],
    computerAlt: "De 8-bitcomputer op breadboards",
    moduleAlt: "Module van de 8-bitcomputer",
};

export const strings = { en, nl };
