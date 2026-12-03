import { Project } from "../types/types";

export const thumbnailUrl = ({ projectName, image }: Project) =>
    `${process.env.PUBLIC_URL || ""}/images/thumbs/${projectName}/${image.replace(/\.[^.]+$/, ".webp")}`;
