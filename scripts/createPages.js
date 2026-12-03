const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const PAGES_DIR = path.join(ROOT, "src", "Pages");
const BUILD_DIR = path.join(ROOT, "build");
const INDEX = path.join(BUILD_DIR, "index.html");

const projectSlugs = fs
    .readdirSync(PAGES_DIR, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map(({ name }) => {
        const source = fs.readFileSync(path.join(PAGES_DIR, name, `${name}.tsx`), "utf8");
        const match = source.match(/\bslug: "([^"]+)"/);
        if (!match) throw new Error(`No project slug found in ${name}.tsx`);
        return match[1];
    });

fs.mkdirSync(path.join(BUILD_DIR, "project"), { recursive: true });
projectSlugs.forEach((slug) => fs.copyFileSync(INDEX, path.join(BUILD_DIR, "project", `${slug}.html`)));
fs.copyFileSync(INDEX, path.join(BUILD_DIR, "404.html"));
console.log(`Created ${projectSlugs.length} project pages and 404.html`);
