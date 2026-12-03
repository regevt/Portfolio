import { FC } from "react"
import "../page.css"
import { useIsMobile } from "../../hooks/useIsMobile"
import { Specs } from "../../Components/Specs/Specs"
import { RichText } from "../../Components/RichText/RichText"
import { useLocale } from "../../hooks/useLocale"
import { projectData } from "../projectData"
import { strings } from "./strings"

export const Data = projectData(
    { id: 3, slug: "stargate", projectName: "stargate", image: "gate_in_display.jpg", tags: ["3D printing", "Electronics"] },
    strings.en.card,
    strings.nl.card
);

export const Stargate: FC = () => {
    const isMobile = useIsMobile();
    const { pick } = useLocale();
    const s = pick(strings.en, strings.nl);

    return (
        <div className="page">
            <h1 className="title">{s.title}</h1>
            <Specs items={Data.specs} />
            <RichText text={s.intro} />
            <img alt={s.finishedAlt} src="/images/stargate/finished_gate.jpg" />
            <h2 className="title">{s.printingTitle}</h2>
            <RichText text={s.printing} />
            <iframe
                width={isMobile ? "380" : "560"}
                height={isMobile ? "" : "315"}
                src="https://www.youtube.com/embed/NiEXRBDkU_o?si=VZ7er3nZQYlcgGWh"
                title={s.videoTitle}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
            ></iframe>
            <h2 className="title">{s.dhdTitle}</h2>
            <RichText text={s.dhd} />
            <img alt={s.dhdAlt} src="/images/stargate/dhd.jpg" />
            <h2 className="title">{s.paintingTitle}</h2>
            {s.painting.map((text, i) => <RichText key={i} text={text} />)}
            <img alt={s.displayAlt} src="/images/stargate/gate_in_display.jpg" />
        </div>
    )
}
