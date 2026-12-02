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
        description: "A 6502 computer on breadboards, with an LCD and a serial port.",
        specs: [
            { label: "CPU", value: "6502" },
            { label: "Display", value: "VGA" },
            { label: "I/O", value: "Serial, PS/2" },
        ],
    },
    title: "6502 computer",
    paragraphs: [
        `After failing with the 8bit computer I switched to Ben Eater other video series, 
        **[Build a 65x02-based computer from scratch](${YOUTUBE})**, this time I bought the kit directly from his **[site](${SITE})**.`,
        `By the end of the series I have a working computer with serial communication and WozMon running`
    ],
    paragraphs2: [
        `The series of videos was very good and informational but I eventually out grow it and wanted to move the computer to more permanent and clean PCB`,
        `Because I have zero experience designing PCB I search for one online and I found **[mike42](${MIKE})** PCB design, it somewhat similar to Ben's design and it has several advantages:\n
        - Power regulation using a 5v linear regulator
        - Reset circuit that adds delay to allow the CPU to stabilized
        - High/Low ROM
        - Unified 1.8432Mhz oscillator for the 65c02 and the ACIA chips
        - Zif (zero force) socket
        - Way smaller footprint`,
        `For the ROMs I went with **[EhBasic (Enhanced BASIC)](${BASIC})** instead of Ben's **[MSBASIC](${MSBASIC})** and Mike42 original software.
         I of course since then modified it to work with my PS/2 keyboard and my RaspberryPI PICO based VGA video card based on the **[JJ6502](${VGA})** and the beginning of SD card support
         The code for the ROM's can be found **[here](${GIT})**`
    ],
    firstBreadboardAlt: "The first 6502 breadboard",
    computerAlt: "The 6502 computer on costume PCB",
};

const nl: typeof en = {
    card: {
        title: "6502-computer",
        description: "Een 6502-computer op breadboards, met een lcd-scherm en een seriële poort.",
        specs: [
            { label: "CPU", value: "6502" },
            { label: "Scherm", value: "VGA" },
            { label: "I/O", value: "Serieel, PS/2" },
        ],
    },
    title: "6502-computer",
    paragraphs: [
        `Nadat het me met de 8-bitcomputer niet lukte, stapte ik over op de andere videoserie van Ben Eater, 
        **[Build a 65x02-based computer from scratch](${YOUTUBE})**. Deze keer kocht ik de kit rechtstreeks via zijn **[site](${SITE})**.`,
        `Aan het einde van de serie had ik een werkende computer met seriële communicatie, waarop WozMon draaide`
    ],
    paragraphs2: [
        `De videoserie was heel goed en leerzaam, maar uiteindelijk was ik hem ontgroeid en wilde ik de computer overzetten op een nettere, permanente printplaat`,
        `Omdat ik nul ervaring heb met het ontwerpen van printplaten, zocht ik er online een, en ik vond het printplaatontwerp van **[mike42](${MIKE})**. Het lijkt redelijk op het ontwerp van Ben en heeft een aantal voordelen:\n
        - Spanningsregeling met een lineaire 5V-regelaar
        - Een resetcircuit met vertraging, zodat de CPU kan stabiliseren
        - Hoge/lage ROM
        - Eén gedeelde oscillator van 1,8432 MHz voor de 65c02 en de ACIA-chip
        - Een ZIF-voet (zero insertion force)
        - Een veel kleiner formaat`,
        `Voor de ROM koos ik **[EhBasic (Enhanced BASIC)](${BASIC})** in plaats van Bens **[MSBASIC](${MSBASIC})** en de originele software van Mike42.
         Sindsdien heb ik die natuurlijk aangepast, zodat hij werkt met mijn PS/2-toetsenbord en mijn VGA-videokaart op basis van een Raspberry Pi Pico, gebaseerd op de **[JJ6502](${VGA})**, en heb ik een begin gemaakt met ondersteuning voor SD-kaarten.
         De code voor de ROM's staat **[hier](${GIT})**`
    ],
    firstBreadboardAlt: "Het eerste 6502-breadboard",
    computerAlt: "De 6502-computer op een eigen printplaat",
};

export const strings = { en, nl };
