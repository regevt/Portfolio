import { FC, useEffect, useMemo, useState } from "react";
import "./Home.css"
import { Card } from "../../Components/Card/Card";
import { Link, useLocation } from "react-router-dom";
import { Pages } from "../../Pages"
import { Footer } from "../../Components/Footer/Footer";
import { useLocale } from "../../hooks/useLocale";
import { ContactForm } from "../../Components/ContactForm/ContactForm";

const ALL = "All";

export const Home: FC = () => {
    const location = useLocation();
    const [selectedTag, setSelectedTag] = useState(ALL);
    const { t, tag: tagLabel } = useLocale();

    const tags = useMemo(() => {
        const names = Array.from(new Set(Pages.flatMap(p => p.data.tags)));
        return [ALL, ...names].map(name => ({
            name,
            count: name === ALL ? Pages.length : Pages.filter(p => p.data.tags.includes(name)).length,
        }));
    }, []);

    const cards = useMemo(() => {
        return Pages
            .filter(proj => selectedTag === ALL || proj.data.tags.includes(selectedTag))
            .map(proj => <Link to={`project/${proj.data.id}`} key={proj.data.projectName}><Card project={proj.data} /></Link>)
    }, [selectedTag])

    useEffect(() => {
        const section = (location.state as { section?: string } | null)?.section;
        if (!section) {
            window.scrollTo(0, 0);
            return;
        }
        document.getElementById(section)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, [location]);

    return <main className="home">
        <section className="wrap intro">
            <h1>{t("home.title")}</h1>
            <p className="lede">{t("home.lede")}</p>
        </section>

        <section id="projects" className="wrap projects">
            <div className="chips" role="group" aria-label={t("home.filter")}>
                {tags.map(c =>
                    <button type="button" key={c.name} className="chip" aria-pressed={selectedTag === c.name}
                        onClick={() => setSelectedTag(c.name)}>
                        {tagLabel(c.name)}<span className="count">{c.count}</span>
                    </button>
                )}
            </div>
            <div className="card-grid">
                {cards}
            </div>
        </section>

        <section id="about" className="wrap about">
            <div className="about-content">
                <h2>{t("home.about")}</h2>
                <div className="about-text">
                    <p>{t("home.about1")}</p>
                    <p className="soft">{t("home.about2")}</p>
                </div>
                <div className="contact">
                    <span className="label">{t("home.elsewhere")}</span>
                    <a target="_blank" rel="noreferrer" href="https://www.linkedin.com/in/regev-tal/">LinkedIn ↗</a>
                    <a target="_blank" rel="noreferrer" href="https://github.com/regevt">GitHub ↗</a>
                </div>
            </div>
        </section>

        <section id="contact" className="wrap contact-section">
            <div className="contact-content">
                <div className="contact-intro">
                    <h2>{t("contact.title")}</h2>
                    <p>{t("contact.lede")}</p>
                </div>
                <ContactForm />
            </div>
        </section>
        <Footer />
    </main>
}
