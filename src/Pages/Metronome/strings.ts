import code from './code.cpp'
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
        "I had started learning to play the piano and was in need of a metronome to practice rhythm.",
        `I found a **[project](${PROJECTHUB})** online that I liked, though the shell design was not to my taste. Also, I would prefer my metronome to be battery powered so that it would be portable.`,
        `This led me to what is quickly becoming my favorite 3D cad software: **[Part3D](${PART3D})**. With this software I designed a new shell.`,
        `The brain of the metronome is a Raspberry Pi Pico. For power management I used TP4056 module paired with 18650 battery, and for the beep I used a simple piezoelectric speaker connected directly to the anode of the two outermost LEDs via a resistor to soften the beep.
         The display is SSD1306 OLED display with resolution of 128x32 pixels. For speed control I used a potentiometer.`,
        { code, language: "cpp" },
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
        "Ik was piano gaan leren spelen en had een metronoom nodig om mijn ritme te oefenen.",
        `Ik vond online een **[project](${PROJECTHUB})** dat me aansprak, al was het ontwerp van de behuizing niet mijn smaak. Ook had ik liever een metronoom op batterijen, zodat ik hem kan meenemen.`,
        `Zo kwam ik uit bij wat al snel mijn favoriete 3D-CAD-programma aan het worden is: **[Part3D](${PART3D})**. Daarmee ontwierp ik een nieuwe behuizing.`,
        `Het brein van de metronoom is een Raspberry Pi Pico. Voor de voeding gebruikte ik een TP4056-module met een 18650-batterij, en voor de piep een eenvoudige piëzoluidspreker die direct op de anode van de twee buitenste leds is aangesloten, via een weerstand om de piep zachter te maken.
         Het scherm is een SSD1306-oledscherm met een resolutie van 128x32 pixels. Om de snelheid te regelen gebruikte ik een potentiometer.`,
        { code, language: "cpp" },
    ] as Paragraph[],
    animationAlt: "De metronoom in werking",
    finishedAlt: "De afgewerkte metronoom",
    caseFrontAlt: "Ontwerp van de metronoombehuizing, voorkant",
    caseBackAlt: "Ontwerp van de metronoombehuizing, achterkant",
};

export const strings = { en, nl };
