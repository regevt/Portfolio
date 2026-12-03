const YOUTUBE = "https://youtube.com/playlist?list=PLowKtXNTBypFbtuVMUVXNR0z1mu7dp7eH&si=uKUKI4l7mQ-dKDXn"
const SITE = "https://eater.net/6502"
const MIKE = "https://github.com/mike42/6502-computer"
const BASIC = "https://6502.org/source/monitors/ehbasic/ehbasic.html"
const MSBASIC = "https://github.com/mist64/msbasic"
const VGA = "https://github.com/jimjag/JJ6502"
const GIT = "https://github.com/regevt/6502"

const en = {
    card: {
        title: "6502 computer",
        description: "A 6502 computer that moved from breadboards to a PCB.",
        specs: [
            { label: "CPU", value: "6502" },
            { label: "Display", value: "VGA" },
            { label: "I/O", value: "Serial, PS/2" },
        ],
    },
    title: "My 6502 Computer: From Breadboard to PCB",
    paragraphs: [
        `After my 8-bit computer didn't work out, I switched to Ben Eater's other video series, [Build a 65c02-based computer from scratch](${YOUTUBE}). This time I bought the kit directly from [his site](${SITE}). By the end of the series I had a working computer with serial communication and a running WozMon.`,
    ],
    sections: [
        {
            title: "Moving to a PCB",
            paragraphs: [
                "The series was excellent and very informative, but eventually I outgrew the breadboards and wanted to move the computer to a cleaner, more permanent setup.",
                `With zero experience designing PCBs, I went looking online and found [mike42's PCB design](${MIKE}). It's similar to Ben's design in many ways, but it has several advantages:`,
                [
                    "- Power regulation using a 5V linear regulator",
                    "- A reset circuit that adds a delay, giving the CPU time to stabilise",
                    "- High/low ROM",
                    "- A single 1.8432 MHz oscillator shared by the 65c02 and the ACIA",
                    "- A ZIF (zero insertion force) socket",
                    "- A much smaller footprint",
                ].join("\n"),
            ],
        },
        {
            title: "The software",
            paragraphs: [
                `For the low ROM, I went with [EhBASIC (Enhanced BASIC)](${BASIC}) instead of Ben's [MSBASIC](${MSBASIC}), and for the high ROM I left mike42's original software.`,
                `Since then, of course, I've kept modifying it. It now works with my PS/2 keyboard (using an adapter from PS/2 to ASCII) and with my Raspberry Pi Pico–based VGA video card, which is based on the [JJ6502](${VGA}). It also has the beginnings of SD card support.`,
                `The ROM code is [on GitHub](${GIT}).`,
            ],
        },
    ],
    firstBreadboardAlt: "The first 6502 breadboard",
    computerAlt: "The 6502 computer on a custom PCB",
};

const nl: typeof en = {
    card: {
        title: "6502-computer",
        description: "Een 6502-computer die van breadboards naar een printplaat verhuisde.",
        specs: [
            { label: "CPU", value: "6502" },
            { label: "Scherm", value: "VGA" },
            { label: "I/O", value: "Serieel, PS/2" },
        ],
    },
    title: "Mijn 6502-computer: van breadboard naar printplaat",
    paragraphs: [
        `Nadat mijn 8-bitcomputer niet gelukt was, stapte ik over op de andere videoserie van Ben Eater, [Build a 65c02-based computer from scratch](${YOUTUBE}). Deze keer kocht ik de kit rechtstreeks via [zijn site](${SITE}). Aan het einde van de serie had ik een werkende computer met seriële communicatie en een draaiende WozMon.`,
    ],
    sections: [
        {
            title: "Overstappen op een printplaat",
            paragraphs: [
                "De serie was uitstekend en heel leerzaam, maar uiteindelijk was ik de breadboards ontgroeid en wilde ik de computer overzetten op een nettere, permanentere opstelling.",
                `Omdat ik nul ervaring had met het ontwerpen van printplaten, ging ik online zoeken en vond ik [het printplaatontwerp van mike42](${MIKE}). Het lijkt in veel opzichten op het ontwerp van Ben, maar heeft een aantal voordelen:`,
                [
                    "- Spanningsregeling met een lineaire 5V-regelaar",
                    "- Een resetcircuit met vertraging, zodat de CPU tijd heeft om te stabiliseren",
                    "- Hoge/lage ROM",
                    "- Eén oscillator van 1,8432 MHz die de 65c02 en de ACIA delen",
                    "- Een ZIF-voet (zero insertion force)",
                    "- Een veel kleiner formaat",
                ].join("\n"),
            ],
        },
        {
            title: "De software",
            paragraphs: [
                `Voor de lage ROM koos ik [EhBASIC (Enhanced BASIC)](${BASIC}) in plaats van Bens [MSBASIC](${MSBASIC}), en in de hoge ROM liet ik de originele software van mike42 staan.`,
                `Sindsdien ben ik er natuurlijk aan blijven sleutelen. Het werkt nu met mijn PS/2-toetsenbord (via een adapter van PS/2 naar ASCII) en met mijn VGA-videokaart met een Raspberry Pi Pico, die gebaseerd is op de [JJ6502](${VGA}). Er is ook een begin gemaakt met ondersteuning voor SD-kaarten.`,
                `De code van de ROM staat [op GitHub](${GIT}).`,
            ],
        },
    ],
    firstBreadboardAlt: "Het eerste 6502-breadboard",
    computerAlt: "De 6502-computer op een eigen printplaat",
};

export const strings = { en, nl };
