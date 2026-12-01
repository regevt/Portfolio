import { FC, Fragment, ReactNode } from "react";
import { CodeBlock, CodeFile, CodeFileBlock } from "./CodeBlock";

// A paragraph is either text, or a source file to show as a code block.
export type Paragraph = string | CodeFile;

// Inline: **bold**, `code`, [text](url) and line breaks (\n). Links open in a new tab.
const TOKEN = /\*\*(.+?)\*\*|`([^`\n]+)`|\[([^\]]+)\]\(([^)\s]+)\)|\n/g;

// Block: a fenced code block, ```lang\n...\n```. The language label is optional.
const FENCE = /```([\w+-]*)\n([\s\S]*?)\n?```/g;

const render = (text: string, keyPrefix = ""): ReactNode[] => {
    const nodes: ReactNode[] = [];
    let last = 0;
    let i = 0;
    for (const match of Array.from(text.matchAll(TOKEN))) {
        const index = match.index ?? 0;
        if (index > last) nodes.push(text.slice(last, index));
        const key = `${keyPrefix}${i++}`;
        const [whole, bold, code, linkText, href] = match;
        if (bold !== undefined) {
            nodes.push(<b key={key}>{render(bold, `${key}.`)}</b>);
        } else if (code !== undefined) {
            nodes.push(<code key={key}>{code}</code>);
        } else if (linkText !== undefined) {
            nodes.push(<a key={key} target="_blank" rel="noreferrer" href={href}>{render(linkText, `${key}.`)}</a>);
        } else {
            nodes.push(<br key={key} />);
        }
        last = index + whole.length;
    }
    if (last < text.length) nodes.push(text.slice(last));
    return nodes;
};

const paragraph = (text: string, key: number): ReactNode => {
    const trimmed = text.replace(/^\n+|\n+$/g, "");
    return trimmed ? <p key={key}>{render(trimmed)}</p> : null;
};

// Renders its own block elements: text becomes <p>, fenced code becomes <pre>.
// Don't wrap it in a <p>, since a <pre> can't sit inside one.
export const RichText: FC<{ text: Paragraph }> = ({ text }) => {
    if (typeof text !== "string") return <CodeFileBlock {...text} />;

    const blocks: ReactNode[] = [];
    let last = 0;
    let i = 0;
    for (const match of Array.from(text.matchAll(FENCE))) {
        const index = match.index ?? 0;
        blocks.push(paragraph(text.slice(last, index), i++));
        const [whole, language, code] = match;
        blocks.push(<CodeBlock key={i++} code={code} language={language} />);
        last = index + whole.length;
    }
    blocks.push(paragraph(text.slice(last), i++));
    return <Fragment>{blocks}</Fragment>;
};
