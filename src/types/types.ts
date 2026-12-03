export interface Spec {
    label: string;
    value: string;
    labelNL?: string;
    valueNL?: string;
}

export interface Project {
    id: number;
    slug: string;
    titleEN: string;
    titleNL: string;
    descriptionEN: string;
    descriptionNL: string;
    projectName: string;
    image: string;
    /** Used to filter projects on the home page. A project can have several. */
    tags: string[];
    specs?: Spec[];
}

export enum lang {
    EN,
    NL
}

export type Theme = "system" | "light" | "dark";
