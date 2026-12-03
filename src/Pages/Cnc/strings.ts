const ArtisanMakes = "https://www.youtube.com/@artisanmakes"
const AlecSteele = "https://www.youtube.com/@AlecSteele"
const MHAnything = "https://www.youtube.com/@MHAnything"
const StumpyNubs = "https://www.youtube.com/@StumpyNubs"
const ScottWalsh = "https://www.youtube.com/@ScottWalshWoodworking"

const en = {
    card: {
        title: "3018 CNC machine",
        description: "My first CNC, upgraded and made safer.",
        specs: [
            { label: "Size", value: "30 × 22 cm" },
            { label: "Capabilities", value: "Wood, plastic, soft metal" },
        ],
    },
    title: "Getting Started With CNC: My Upgraded 3018",
    paragraphs: [
        `One of the things I do in my pass time is watching makers channels on YouTube. For metalworking that's channels like [Artisan Makes](${ArtisanMakes}), [Alec Steele](${AlecSteele}) and [MH Anything](${MHAnything}). For woodworking it's [Stumpy Nubs](${StumpyNubs}) and [Scott Walsh](${ScottWalsh}), plus many more makers and DIYers. After watching so many of their videos, I reached the point where I wanted a CNC of my own to get my feet wet in the world of subtractive manufacturing.`,
    ],
    sections: [
        {
            title: "Choosing a machine",
            paragraphs: [
                "CNC machines are loud, messy and expensive. Since I didn't know whether I'd keep using it, I needed something small and cheap.",
                "Back when I was shopping, YouTube was full of reviews of the Genmitsu 3018-PROVer, a beginner-level desktop CNC. It got good reviews, but it also cost quit a bit more than it's clones, sometimes a lot more. In the end I went with the VEVOR 3018 Pro.",
            ],
        },
        {
            title: "First impressions",
            paragraphs: [
                "The machine arrived very well packed, with very reasonable assembly instructions. Its specs:",
                [
                    "- A 775 motor with a top speed of up to 10,000 RPM",
                    "- A frame made of aluminium extrusions and Delrin plastic",
                    "- Linear rods for the bed (10 mm) and the gantry (8 mm)",
                    "- Three NEMA17 stepper motors",
                    "- Lead screws for the the axis",
                    "- Custom 24v main board with GRBL 1.1",
                ].join("\n"),
            ],
        },
        {
            title: "First project: an acrylic Stargate",
            paragraphs: [
                "Once it was assembled, I needed a project to test it with. Naturally, I chose a Stargate, cut from acrylic (plexiglass) and lit from below by LEDs.",
                "The machine ran through the job with no issues, although I had to lower the feed rate quite a bit. I designed the base to hold addressable LEDs and an Arduino Nano, and printed it on what was then my main printer, an Ender S3 Pro.",
            ],
        },
    ],
    upgradeSections: [
        {
            title: "Pushing it further",
            paragraphs: [
                "After using the CNC for a while, I wanted to see how far I could push it. That meant a few upgrades:",
                [
                    "- **Gantry:** replaced with one I designed and 3D printed myself.",
                    "- **Motion:** the X-axis linear rods were swapped for linear rails.",
                    "- **Spindle motor:** replaced with the same type, but faster, and this time a name-brand one from Genmitsu (remember them from the reviews?).",
                    "- **Work area:** to get a bit more room, I reused the aluminium extrusions from my old Ender S3 Pro, bringing the machine to 30 × 22 cm.",
                ].join("\n"),
            ],
        },
        {
            title: "Safety and tidiness",
            paragraphs: [
                "I also made a few fixes to make the machine safer and neater:",
                [
                    "- **End stops** on the X and Y axes, so it now has hard limits on both sides.",
                    "- **Cable management** with a drag chain and cable sleeves.",
                    "- **An emergency stop button** on the front to kill the machine in case of a catastrophic failure. This is the most important upgrade of all.",
                ].join("\n"),
            ],
        },
    ],
    partsAlt: "Parts of the CNC machine before assembly",
    machineAlt: "The CNC machine",
    engravingAlt: "A Stargate engraved in acrylic",
    upgradeAlt: "The upgraded CNC"
};

const nl: typeof en = {
    card: {
        title: "3018 CNC-machine",
        description: "Mijn eerste CNC, verbeterd en veiliger gemaakt.",
        specs: [
            { label: "Formaat", value: "30 × 22 cm" },
            { label: "Mogelijkheden", value: "Hout, kunststof, zacht metaal" },
        ],
    },
    title: "Beginnen met CNC: mijn verbeterde 3018",
    paragraphs: [
        `In mijn vrije tijd kijk ik graag naar makerkanalen op YouTube. Voor metaalbewerking zijn dat kanalen als [Artisan Makes](${ArtisanMakes}), [Alec Steele](${AlecSteele}) en [MH Anything](${MHAnything}). Voor houtbewerking zijn het [Stumpy Nubs](${StumpyNubs}) en [Scott Walsh](${ScottWalsh}), en nog veel meer makers en doe-het-zelvers. Na zoveel van hun video's kwam ik op het punt dat ik zelf een CNC wilde, om kennis te maken met de wereld van het verspanen.`,
    ],
    sections: [
        {
            title: "Een machine kiezen",
            paragraphs: [
                "CNC-machines zijn luid, rommelig en duur. Omdat ik niet wist of ik hem zou blijven gebruiken, had ik iets kleins en goedkoops nodig.",
                "Toen ik op zoek was, stond YouTube vol met reviews van de Genmitsu 3018-PROVer, een desktop-CNC voor beginners. Die kreeg goede reviews, maar was ook flink duurder dan de klonen, soms zelfs heel veel duurder. Uiteindelijk koos ik voor de VEVOR 3018 Pro.",
            ],
        },
        {
            title: "Eerste indruk",
            paragraphs: [
                "De machine kwam heel goed verpakt aan, met een prima montagehandleiding. De specificaties:",
                [
                    "- Een 775-motor met een topsnelheid tot 10.000 toeren per minuut",
                    "- Een frame van aluminium profielen en delrin (kunststof)",
                    "- Geleidestangen voor het bed (10 mm) en de gantry (8 mm)",
                    "- Drie NEMA17-stappenmotoren",
                    "- Draadspindels voor de assen",
                    "- Een speciaal 24V-moederbord met GRBL 1.1",
                ].join("\n"),
            ],
        },
        {
            title: "Eerste project: een Stargate van acryl",
            paragraphs: [
                "Toen hij in elkaar zat, had ik een project nodig om hem te testen. Natuurlijk koos ik voor een Stargate, uit acryl (plexiglas) gesneden en van onderen verlicht door leds.",
                "De machine voerde de klus zonder problemen uit, al moest ik de voedingssnelheid flink verlagen. De voet ontwierp ik zo dat er adresseerbare leds en een Arduino Nano in passen, en ik printte hem op wat toen mijn hoofdprinter was, een Ender S3 Pro.",
            ],
        },
    ],
    upgradeSections: [
        {
            title: "Er meer uithalen",
            paragraphs: [
                "Nadat ik de CNC een tijdje had gebruikt, wilde ik zien hoe ver ik kon gaan. Daarvoor waren een paar upgrades nodig:",
                [
                    "- **Gantry:** vervangen door een die ik zelf heb ontworpen en 3D-geprint.",
                    "- **Beweging:** de geleidestangen van de X-as zijn vervangen door lineaire rails.",
                    "- **Spindelmotor:** vervangen door hetzelfde type, maar sneller, en deze keer van een A-merk, Genmitsu (weet je nog, van de reviews?).",
                    "- **Werkgebied:** om wat meer ruimte te krijgen, heb ik de aluminium profielen van mijn oude Ender S3 Pro hergebruikt. De machine is nu 30 × 22 cm.",
                ].join("\n"),
            ],
        },
        {
            title: "Veilig en netjes",
            paragraphs: [
                "Ik heb ook een paar dingen aangepast om de machine veiliger en netter te maken:",
                [
                    "- **Eindschakelaars** op de X- en Y-as, zodat hij nu aan beide kanten een harde limiet heeft.",
                    "- **Kabelmanagement** met een kabelrups en kabelkousen.",
                    "- **Een noodstopknop** aan de voorkant om de machine uit te schakelen als er iets ernstig misgaat. Dit is de belangrijkste upgrade van allemaal.",
                ].join("\n"),
            ],
        },
    ],
    partsAlt: "Onderdelen van de CNC-machine voor de montage",
    machineAlt: "De CNC-machine",
    engravingAlt: "Een Stargate gegraveerd in acryl",
    upgradeAlt: "De geüpgradede CNC-machine"
};

export const strings = { en, nl };
