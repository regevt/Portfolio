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
        title: "3018 CNC-machine",
        description: "Mijn eerste stap in de wereld van CNC",
        specs: [
            { label: "Formaat", value: "30cm x 18cm" },
            { label: "Mogelijkheden", value: "Hout, kunststof, zacht metaal" },
        ],
    },
    title: "3018 CNC-machine",
    paragraphs: [
        `Een van mijn hobby's is het kijken naar 'maak'-kanalen op YouTube, zoals **[Artisan Makes](${ArtisanMakes})**, **[Alec Steele](${AlecSteele})** en **[MH Anything](${MHAnything})** voor metaalbewerking, **[Stumpy Nubs](${StumpyNubs})** en **[Scott Walsh](${ScottWalsh})** voor houtbewerking, en nog veel meer makers en doe-het-zelvers`,
        `Na zoveel van hun video's wilde ik op een gegeven moment zelf een CNC, om kennis te maken met verspanend produceren
         Tegelijk weet ik dat CNC-machines luid, rommelig en duur zijn, dus ik zocht iets kleins en goedkoops, omdat ik niet wist of ik hem zou blijven gebruiken`,
        `Toen ik hem kocht, stond YouTube vol met reviews van de Genmitsu 3018-PROVe, een desktop-CNC voor beginners. Die werd wel als goed aangeprezen, maar was ook duurder dan de klonen, soms zelfs veel duurder. Uiteindelijk koos ik voor de VEVOR 3018 Pro`,
        `Hij kwam heel goed verpakt aan, met een prima montagehandleiding. De motor is een 775 met een topsnelheid tot 10.000 toeren per minuut, het frame is gemaakt van aluminium profielen en delrin, en zowel het bed als de gantry lopen over geleidestangen, van respectievelijk 10 mm en 8 mm`,
        `Na de montage had ik een project nodig om hem te testen. Ik koos (natuurlijk) voor een Stargate van acryl (plexiglas) met leds die hem van onderen verlichten`,
        `De machine kwam er zonder problemen doorheen, al moest ik de voedingssnelheid flink verlagen. De voet ontwierp ik voor adresseerbare leds en een Arduino Nano, en ik printte hem op wat toen mijn hoofdprinter was, de Ender S3 Pro`
    ],
    title2: "Meer vermogen en stijfheid",
    paragraphs2: [
        `Nadat ik de CNC een tijdje had gebruikt, wilde ik kijken of ik er meer uit kon halen. Daarvoor waren een paar upgrades nodig: ik verving de gantry door een die ik zelf ontwierp, de geleidestangen door lineaire rails, en de motor door hetzelfde type, maar sneller en van een A-merk (weet je nog, Genmitsu uit de aanbevelingen)`,
    ],
    partsAlt: "Onderdelen van de CNC-machine voor de montage",
    machineAlt: "De CNC-machine",
    engravingAlt: "Een Stargate gegraveerd in acryl",
};

export const strings = { en, nl };
