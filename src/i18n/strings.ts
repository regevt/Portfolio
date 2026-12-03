import { lang } from "../types/types";

const en = {
    "nav.projects": "Projects",
    "nav.about": "About",
    "nav.contact": "Contact",
    "nav.main": "Main",
    "menu.open": "Open menu",
    "menu.close": "Close menu",
    "theme.toLight": "Switch to light theme",
    "theme.toDark": "Switch to dark theme",
    "lang.switch": "Nederlands",

    "home.eyebrow": "Workshop log · {count} builds",
    "home.title": "A place for my projects",
    "home.lede": "Projects in wood, 3D prints and electronics, each with the build, the materials, and the lessons it taught me.",
    "home.filter": "Filter projects",
    "home.about": "About me",
    "home.about1": "My name is Regev Tal-Snijder. I am a software developer, hobbyist woodworker and all-around tinkerer. When I moved into my quaint old Dutch house, I quickly took care of the old rotten balcony deck. After that I just kept going. With my tool shed and 3D printer I managed to create anything from dog bowl stands to bread board computers. On this page I log everything that went well and… less good.",
    "home.about2": "Most of these are first attempts. Each page says what went wrong as well as what worked.",
    "home.elsewhere": "Elsewhere",

    "contact.title": "Get in touch",
    "contact.lede": "Questions about a build, or something you'd like to make together? Send me a message.",
    "contact.name": "Name",
    "contact.email": "Email",
    "contact.message": "Message",
    "contact.send": "Send message",
    "contact.sending": "Sending…",
    "contact.success": "Thanks! Your message is on its way.",
    "contact.error": "Something went wrong. Please try again, or reach me on LinkedIn.",

    "tag.All": "All",
    "tag.Woodworking": "Woodworking",
    "tag.Electronics": "Electronics",
    "tag.3D printing": "3D printing",
    "tag.CNC": "CNC",

    "project.back": "← All projects",
    "project.more": "More projects",
    "project.previous": "← Previous",
    "project.next": "Next →",
    "lightbox.expanded": "Expanded view",
    "lightbox.previous": "Previous photo",
    "lightbox.next": "Next photo",
    "code.more": "Show all {count} lines",
    "code.less": "Show less",
};

export type StringKey = keyof typeof en;

const nl: Record<StringKey, string> = {
    "nav.projects": "Projecten",
    "nav.about": "Over mij",
    "nav.contact": "Contact",
    "nav.main": "Hoofdmenu",
    "menu.open": "Menu openen",
    "menu.close": "Menu sluiten",
    "theme.toLight": "Licht thema gebruiken",
    "theme.toDark": "Donker thema gebruiken",
    "lang.switch": "English",

    "home.eyebrow": "Werkplaatslogboek · {count} projecten",
    "home.title": "Een plek voor mijn projecten",
    "home.lede": "Projecten in hout, 3D-prints en elektronica, elk met het bouwproces, de materialen en de lessen die het me leerde.",
    "home.filter": "Projecten filteren",
    "home.about": "Over mij",
    "home.about1": "Mijn naam is Regev Tal-Snijder. Ik ben softwareontwikkelaar, hobbyhoutbewerker en knutselaar in de breedste zin. Toen ik in mijn charmante oude Nederlandse huis trok, pakte ik al snel het oude, verrotte balkonterras aan. Daarna ben ik gewoon doorgegaan. Met mijn schuur vol gereedschap en mijn 3D-printer heb ik van alles gemaakt, van voerstandaards voor honden tot breadboardcomputers. Op deze pagina houd ik bij wat er goed ging en… wat minder goed ging.",
    "home.about2": "De meeste zijn eerste pogingen. Op elke pagina staat wat er misging en wat wel werkte.",
    "home.elsewhere": "Elders",

    "contact.title": "Neem contact op",
    "contact.lede": "Een vraag over een project, of iets wat je samen wilt maken? Stuur me een bericht.",
    "contact.name": "Naam",
    "contact.email": "E-mail",
    "contact.message": "Bericht",
    "contact.send": "Verstuur bericht",
    "contact.sending": "Versturen…",
    "contact.success": "Bedankt! Je bericht is onderweg.",
    "contact.error": "Er ging iets mis. Probeer het opnieuw, of bereik me via LinkedIn.",

    "tag.All": "Alles",
    "tag.Woodworking": "Houtbewerking",
    "tag.Electronics": "Elektronica",
    "tag.3D printing": "3D-printen",
    "tag.CNC": "CNC",

    "project.back": "← Alle projecten",
    "project.more": "Meer projecten",
    "project.previous": "← Vorige",
    "project.next": "Volgende →",
    "lightbox.expanded": "Vergrote weergave",
    "lightbox.previous": "Vorige foto",
    "lightbox.next": "Volgende foto",
    "code.more": "Toon alle {count} regels",
    "code.less": "Toon minder",
};

export const strings: Record<lang, Record<StringKey, string>> = {
    [lang.EN]: en,
    [lang.NL]: nl,
};
