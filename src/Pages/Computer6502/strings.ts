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
        **[Build a 65x02-based computer from scratch](${YOUTUBE}), this time I bought the kit directly from his **[site](${SITE}).`,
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
            { label: "Scherm", value: "16×2 lcd" },
            { label: "I/O", value: "DB9 serieel" },
        ],
    },
    title: "6502-computer",
    paragraphs: [
        "[Placeholder: waarom je een 6502-computer bouwde, en wat je volgde of zelf ontwierp.]",
        "[Placeholder: hoe het bouwen ging, wat er kapotging, en wat je anders zou doen.]",
    ],
    paragraphs2: [],
    firstBreadboardAlt: "Het eerste 6502-breadboard",
    computerAlt: "De 6502-computer met lcd-scherm en seriële poort",
};

export const strings = { en, nl };
