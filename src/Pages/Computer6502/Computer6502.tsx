import { FC } from "react"
import "../page.css"
import { Specs } from "../../Components/Specs/Specs"
import { RichText } from "../../Components/RichText/RichText"
import { useLocale } from "../../hooks/useLocale"
import { projectData } from "../projectData"
import { strings } from "./strings"

export const Data = projectData(
    { id: 5, slug: "6502-computer", projectName: "6502", image: "IMG_1164.jpg", tags: ["Electronics"] },
    strings.en.card,
    strings.nl.card
);

export const Computer6502: FC = () => {
    const { pick } = useLocale();
    const s = pick(strings.en, strings.nl);

    return (
        <div className="page">
            <h1 className="title">{s.title}</h1>
            <Specs items={Data.specs} />
            <div>
                {s.paragraphs.map((text, i) => <RichText key={i} text={text} />)}
            </div>
            <div style={{ marginTop: "30px" }}>
                <img alt={s.firstBreadboardAlt} src="/images/6502/IMG_1164.jpg" />
            </div>
            {s.sections.map(section => (
                <section key={section.title}>
                    <h2 className="title">{section.title}</h2>
                    {section.paragraphs.map((text, i) => <RichText key={i} text={text} />)}
                </section>
            ))}
            <div style={{ marginTop: "30px" }}>
                <img alt={s.computerAlt} src="/images/6502/IMG_0047.jpg" />

            </div>
        </div>
    )
}
