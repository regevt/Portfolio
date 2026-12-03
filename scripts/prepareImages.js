const { execFileSync } = require("child_process");
const fs = require("fs");
const path = require("path");

const IMAGES_DIR = path.join(__dirname, "..", "public", "images");
const THUMBS_DIR = path.join(IMAGES_DIR, "thumbs");
const SRGB_PROFILE = "/usr/share/color/icc/colord/sRGB.icc";
const MAX_PHOTO_SIZE = 2000;
const MAX_THUMB_SIZE = 800;

const magick = (...args) => execFileSync("magick", args, { encoding: "utf8" });

const listPhotos = (dir) =>
    fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
        const file = path.join(dir, entry.name);
        if (file === THUMBS_DIR) return [];
        if (entry.isDirectory()) return listPhotos(file);
        return /\.(jpe?g|png)$/i.test(entry.name) ? [file] : [];
    });

const describe = (file) => {
    const [width, height, orientation, comment, profiles] = magick(
        "identify", "-quiet", "-format", "%w\n%h\n%[orientation]\n%[comment]\n%[profiles]", file
    ).split("\n");
    return { width: Number(width), height: Number(height), profiles, orientation, comment };
};

const PNG_METADATA = ["tEXt", "iTXt", "zTXt", "eXIf", "tIME", "caBX"];

const hasPngMetadata = (file) => {
    if (!/png$/i.test(file)) return false;
    const data = fs.readFileSync(file);
    let position = 8;
    while (position < data.length) {
        if (PNG_METADATA.includes(data.toString("latin1", position + 4, position + 8))) return true;
        position += 12 + data.readUInt32BE(position);
    }
    return false;
};

const needsCleaning = ({ width, height, profiles, orientation, comment }) =>
    Math.max(width, height) > MAX_PHOTO_SIZE || Boolean(profiles || comment) ||
    !["Undefined", "TopLeft"].includes(orientation);

const cleanPhoto = (file, { profiles }) => {
    const extension = path.extname(file);
    const output = `${file.slice(0, -extension.length)}.cleaned${extension}`;
    const toSrgb = /icc|icm/.test(profiles) ? ["-profile", SRGB_PROFILE] : [];
    magick(file, "-auto-orient", ...toSrgb, "-resize", `${MAX_PHOTO_SIZE}x${MAX_PHOTO_SIZE}>`,
        "-strip", "-define", "png:exclude-chunks=all", "-quality", /png/i.test(extension) ? "95" : "82", output);
    fs.renameSync(output, file);
};

const thumbFor = (file) =>
    path.join(THUMBS_DIR, path.relative(IMAGES_DIR, file)).replace(/\.[^.]+$/, ".webp");

const makeThumb = (file) => {
    const thumb = thumbFor(file);
    fs.mkdirSync(path.dirname(thumb), { recursive: true });
    magick(file, "-resize", `${MAX_THUMB_SIZE}x${MAX_THUMB_SIZE}>`, "-strip", "-quality", "80", thumb);
};

listPhotos(IMAGES_DIR).forEach((file) => {
    const details = describe(file);
    const dirty = needsCleaning(details) || hasPngMetadata(file);
    if (dirty) cleanPhoto(file, details);
    const belongsToProject = path.dirname(file) !== IMAGES_DIR;
    if (belongsToProject && (dirty || !fs.existsSync(thumbFor(file)))) makeThumb(file);
    if (dirty) console.log(`Cleaned ${path.relative(IMAGES_DIR, file)}`);
});
