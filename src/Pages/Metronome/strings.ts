import code from './code.py'
import { Paragraph } from '../../Components/RichText/RichText'

const PROJECTHUB = "https://projecthub.arduino.cc/mircemk/diy-simple-arduino-metronome-eabd20"
const PART3D = "https://part3d.app/"
const en = {
    card: {
        title: "Metronome",
        description: "A desk metronome with a sweep of LEDs and a BPM display.",
        specs: [
            { label: "Display", value: "OLED" },
            { label: "Beat", value: "LEDs, Piezo" },
            { label: "Case", value: "3D printed" },
        ],
    },
    title: "Metronome",
    paragraphs: [
        "I started learning playing on the piano and needed a metronome to practice passing",
        `I found **[this project](${PROJECTHUB})** online that I liked, how ever the design of the shell I did not like, also I wanted main to be buttery powered for portability`,
        `I quick jumped to what is becoming my favorite 3D cad software, **[Part3D](${PART3D})** and designed a new shell`,
        { code, language: "python" },
    ] as Paragraph[],
    animationAlt: "The metronome running",
    finishedAlt: "The finished metronome",
    caseFrontAlt: "Design of the metronome case, front",
    caseBackAlt: "Design of the metronome case, back",
};

const nl: typeof en = {
    card: {
        title: "Metronoom",
        description: "Een bureaumetronoom met een lichtzwaai van leds en een BPM-display.",
        specs: [
            { label: "Scherm", value: "OLED" },
            { label: "Tel", value: "Leds, piëzo" },
            { label: "Behuizing", value: "3D-geprint" },
        ],
    },
    title: "Metronoom",
    paragraphs: [
        "Ik ben piano gaan leren spelen en had een metronoom nodig om in het juiste tempo te oefenen",
        `Ik vond online **[dit project](${PROJECTHUB})** dat me aansprak, maar het ontwerp van de behuizing vond ik niet mooi, en ik wilde dat hij op batterijen werkte, zodat ik hem kan meenemen`,
        `Ik dook meteen in wat mijn favoriete 3D-CAD-programma aan het worden is, **[Part3D](${PART3D})**, en ontwierp een nieuwe behuizing`,
        { code, language: "python" },
    ] as Paragraph[],
    animationAlt: "De metronoom in werking",
    finishedAlt: "De afgewerkte metronoom",
    caseFrontAlt: "Ontwerp van de metronoombehuizing, voorkant",
    caseBackAlt: "Ontwerp van de metronoombehuizing, achterkant",
};

export const strings = { en, nl };
