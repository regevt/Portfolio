const ArtisanMakes = "https://www.youtube.com/@artisanmakes"
const AlecSteele = "https://www.youtube.com/@AlecSteele"
const MHAnything = "https://www.youtube.com/@MHAnything"
const StumpyNubs = "https://www.youtube.com/@StumpyNubs"
const ScottWalsh = "https://www.youtube.com/@ScottWalshWoodworking"

const en = {
    card: {
        title: "3018 CNC machine",
        description: "First forte into CNC",
        specs: [
            { label: "Size", value: "30cm x 18cm" },
            { label: "Capabilities", value: "Wood, plastic, soft metal" },
        ],
    },
    title: "3018 CNC machine",
    paragraphs: [
        `Part of my hobbies is watching 'manufacturing' channels on YouTube, channels like **[Artisan Makes](${ArtisanMakes})**, **[Alec Steele](${AlecSteele})**, **[MH Anything](${MHAnything})** for metalworking and **[Stumpy Nubs](${StumpyNubs})** and **[Scott Walsh](${ScottWalsh})** for woodworking, and many more makes and DIYers`,
        `After watching so many of their videos I got to a point when I wanted a CNC to get my feet wet in the world of subtractive manufacturing
         that said, I know CNC's are loud, messy and expansive, so I needed something small and cheep because I did not know if I will continue using it`,
        `Back when I bought it YouTube was filled with reviews for Genmitsu 3018-PROVe, a beginner level desktop CNC, while it was advertized as good it was also more expansive then the clones, some times by a lot. In the end I wen with VEVOR 3018 Pro`,
        `it arrives packed very well and with a very reasonable assembly instructions, the motor is 775 with a top speed of up-to 10k RPM, the shell is made of aluminum extrusions and delrin plastic, both the bed and the gentry runs on linear rods, 10mm and 8mm respectively`,
        `After the assembly I needed a project to test it with, I decided to go for (of course) a Stargate made from acrylic (plexiglass) with LED's that light it from below`,
        `the machine ran throw it with no issues although I needed the reduce the feed speed quit a bit, the base I designed to use addressable LEDs and arduino nano, I printed it on my main printer at the time, Ender S3 Pro`
    ],
    title2: "More power, and stiffness",
    paragraphs2: [
        `After some time using the CNC I decided I want to see if I can push it further, for that it will need a few upgrades, I replaced the gentry with one I designed, the linear rods with linear rails and the motor with the same but faster and a name-brand (remember Genmitsu from the recommendations)`,
    ],
    partsAlt: "Parts of the CNC machine before assembly",
    machineAlt: "The CNC machine",
    engravingAlt: "A Stargate engraved in acrylic",
};

const nl: typeof en = {
    card: {
        title: "CNC-machine",
        description: "Een CNC-machine van aluminium profielen. Eerste klus: een Stargate in acryl.",
        specs: [
            { label: "Frame", value: "Aluminium profielen" },
            { label: "Eerste klus", value: "Gegraveerd acryl" },
        ],
    },
    title: "CNC-machine",
    paragraphs: [
        "[Placeholder: welke machine of kit dit is, en waarom je een CNC wilde.]",
        "[Placeholder: het in elkaar zetten, de eerste sneden, en wat je er nu mee maakt.]",
    ],
    title2: "More power, and stiffness",
    paragraphs2: [],
    partsAlt: "Onderdelen van de CNC-machine voor de montage",
    machineAlt: "De CNC-machine",
    engravingAlt: "Een Stargate gegraveerd in acryl",
};

export const strings = { en, nl };
