const MOVIE = "https://www.imdb.com/title/tt0111282/";
const SHOW = "https://www.imdb.com/title/tt0118480";
const PROJECT = "https://thestargateproject.com/";
const ASSEMBLY = "https://www.youtube.com/watch?v=ElTCFurf5us";

const en = {
    card: {
        title: "Stargate",
        description: "Printable 'working' Stargate, with a dial home device.",
        specs: [
            { label: "Build", value: "3D printed" },
            { label: "Electronics", value: "PCBs & motors" },
            { label: "Finish", value: "Base coats, dry brushing" },
        ],
    },
    title: "Building My Own Working Stargate",
    intro: `For as long as I can remember, I've been a fan of the movie [Stargate (1994)](${MOVIE}), and later of the TV series [Stargate SG-1 (1997)](${SHOW}). So when Kristian from [The Stargate Project](${PROJECT}) released a 3D-printable "working" Stargate, I simply had to build one.`,
    finishedAlt: "The finished Stargate",
    printingTitle: "Printing and assembly",
    printing: `Printing the gate took several days, and by the end I had a pile of dozens of parts. Thanks to Kristian's [assembly video](${ASSEMBLY}), putting it all together was a breeze, and before long I had a working gate.`,
    videoTitle: "YouTube video player",
    dhdTitle: "The DHD",
    dhd: "The gate comes with its own DHD (dial home device). I ordered the DHD's PCB fully assembled from PCBWay, since I don't have the skills or the equipment to solder SMD parts myself.",
    dhdAlt: "The dial home device",
    paintingTitle: "Paint and finishing touches",
    painting: [
        "With the printing and electronics done, there was only one thing left: paint.",
        "I painted the platform to look like rock, using base coats and dry brushing. I left the gate itself unpainted, because I didn't trust my painting skill to do it justice.",
        "One last problem came up when I went to put it in the display cabinet: the stairs stuck out too far. To fix it, I modified one of the walls and printed a \"plug\" to fill the gap where the stairs used to be.",
    ],
    displayAlt: "The Stargate in the display cabinet",
};

const nl: typeof en = {
    card: {
        title: "Stargate",
        description: "Een printbare 'werkende' Stargate, met een dial home device.",
        specs: [
            { label: "Bouw", value: "3D-geprint" },
            { label: "Elektronica", value: "Printplaten en motoren" },
            { label: "Afwerking", value: "Grondlagen, drybrushing" },
        ],
    },
    title: "Mijn eigen werkende Stargate bouwen",
    intro: `Zolang ik me kan herinneren ben ik fan van de film [Stargate (1994)](${MOVIE}), en later ook van de tv-serie [Stargate SG-1 (1997)](${SHOW}). Dus toen Kristian van [The Stargate Project](${PROJECT}) een 3D-printbare "werkende" Stargate uitbracht, moest ik er gewoon een bouwen.`,
    finishedAlt: "De afgewerkte Stargate",
    printingTitle: "Printen en in elkaar zetten",
    printing: `Het printen van de gate duurde meerdere dagen, en aan het eind had ik een stapel van tientallen onderdelen. Dankzij Kristians [montagevideo](${ASSEMBLY}) was alles in elkaar zetten een fluitje van een cent, en al snel had ik een werkende gate.`,
    videoTitle: "YouTube-videospeler",
    dhdTitle: "De DHD",
    dhd: "Bij de gate hoort een eigen DHD (dial home device). De printplaat van de DHD bestelde ik volledig geassembleerd bij PCBWay, omdat ik niet de vaardigheden of de apparatuur heb om zelf SMD-onderdelen te solderen.",
    dhdAlt: "Het dial home device",
    paintingTitle: "Verf en de laatste details",
    painting: [
        "Toen het printen en de elektronica klaar waren, bleef er nog maar één ding over: verven.",
        "Het voetstuk schilderde ik zodat het op rots lijkt, met grondlagen en drybrushing. De gate zelf liet ik ongeverfd, omdat ik er niet op vertrouwde dat mijn schilderkunsten hem recht zouden doen.",
        "Er dook nog één laatste probleem op toen ik hem in de vitrinekast wilde zetten: de trap stak te ver uit. Om dat op te lossen paste ik een van de wanden aan en printte ik een \"plug\" om het gat te vullen waar de trap had gezeten.",
    ],
    displayAlt: "De Stargate in de vitrinekast",
};

export const strings = { en, nl };
