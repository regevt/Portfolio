import { FC } from "react"
import "../page.css"
import { Specs } from "../../Components/Specs/Specs"
import { RichText } from "../../Components/RichText/RichText"
import { useLocale } from "../../hooks/useLocale"
import { projectData } from "../projectData"
import { strings } from "./strings"

export const Data = projectData(
    { id: 7, slug: "cnc", projectName: "cnc", image: "IMG_0057.jpg", tags: ["CNC", "Electronics", "3D printing"] },
    strings.en.card,
    strings.nl.card
);

export const Cnc: FC = () => {
    const { pick } = useLocale();
    const s = pick(strings.en, strings.nl);

    return (
        <div className="page">
            <h1 className="title">{s.title}</h1>
            <Specs items={Data.specs} />
            <div>
                {s.paragraphs.map((text, i) => <RichText key={i} text={text} />)}
            </div>

            <section key={s.sections[0].title}>
                <h2 className="title">{s.sections[0].title}</h2>
                {s.sections[0].paragraphs.map((text, i) => <RichText key={i} text={text} />)}
            </section>
            <section key={s.sections[1].title}>
                <h2 className="title">{s.sections[1].title}</h2>
                {s.sections[1].paragraphs.map((text, i) => <RichText key={i} text={text} />)}
            </section>

            <div className="imageGrid">
                <img alt={s.partsAlt} src="/images/cnc/23467A62-1EE1-4CF5-8FA4-B4A8C4F6D2F9.JPG" />
                <img alt={s.machineAlt} src="/images/cnc/5FCCF269-7B03-47B0-8C24-E937CDA9A274.JPG" />
            </div>
            <section key={s.sections[2].title}>
                <h2 className="title">{s.sections[2].title}</h2>
                {s.sections[2].paragraphs.map((text, i) => <RichText key={i} text={text} />)}
            </section>

            <video controls muted playsInline preload="metadata" src="/images/cnc/IMG_0938.mp4" />
            <img alt={s.engravingAlt} src="/images/cnc/IMG_0939.JPG" />
            <video controls muted playsInline preload="metadata">
                <source src="/images/cnc/IMG_0971.webm" type="video/webm" />
                <source src="/images/cnc/IMG_0971.mp4" type="video/mp4" />
            </video>
            {s.upgradeSections.map(section => (
                <section key={section.title}>
                    <h2 className="title">{section.title}</h2>
                    {section.paragraphs.map((text, i) => <RichText key={i} text={text} />)}
                </section>
            ))}
            <img alt={s.upgradeAlt} src="/images/cnc/IMG_0057.jpg" />
        </div>
    )
}
