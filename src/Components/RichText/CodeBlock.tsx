import { FC, useEffect, useId, useMemo, useRef, useState } from "react";
import { useLocale } from "../../hooks/useLocale";
import { highlight } from "./highlight";

/** Lines shown while a long code block is collapsed. */
const PREVIEW_LINES = 12;
/** Blocks only this many lines past the preview are shown in full, since hiding a few lines isn't worth a button. */
const SLACK_LINES = 3;

export interface CodeFile {
    /** URL of the source file, from importing it: `import code from "./code.py"`. */
    code: string;
    language?: string;
}

export const CodeBlock: FC<{ code: string; language?: string }> = ({ code, language }) => {
    const { t } = useLocale();
    const [expanded, setExpanded] = useState(false);
    const blockRef = useRef<HTMLDivElement>(null);
    const id = useId();
    const html = useMemo(() => highlight(code, language), [code, language]);

    const lineCount = code.split("\n").length;
    const collapsible = lineCount > PREVIEW_LINES + SLACK_LINES;
    const collapsed = collapsible && !expanded;

    const toggle = () => {
        setExpanded(!expanded);
        // When collapsing a long block, its top may be far above the screen: bring it back into view.
        if (expanded) {
            requestAnimationFrame(() => {
                const block = blockRef.current;
                if (block && block.getBoundingClientRect().top < 0) block.scrollIntoView({ block: "start" });
            });
        }
    };

    return (
        <div ref={blockRef} className={`codeBlock${collapsed ? " collapsed" : ""}`}>
            <pre id={id} data-language={language || undefined}
                style={collapsed ? { maxHeight: `calc(${PREVIEW_LINES}lh + 16px)` } : undefined}>
                {html === undefined
                    ? <code>{code}</code>
                    : <code className="hljs" dangerouslySetInnerHTML={{ __html: html }} />}
            </pre>
            {collapsible && (
                <button type="button" className="codeToggle" aria-expanded={expanded} aria-controls={id} onClick={toggle}>
                    {expanded ? t("code.less") : t("code.more", { count: lineCount })}
                </button>
            )}
        </div>
    );
};

// Loads a source file at runtime and shows it as a code block.
export const CodeFileBlock: FC<CodeFile> = ({ code: src, language }) => {
    const [code, setCode] = useState<string>();

    useEffect(() => {
        const controller = new AbortController();
        fetch(src, { signal: controller.signal })
            .then(response => {
                if (!response.ok) throw new Error(`${response.status} ${response.statusText}`);
                return response.text();
            })
            .then(text => setCode(text.replace(/\n+$/, "")))
            .catch(error => {
                if (!controller.signal.aborted) console.error(`Could not load code from ${src}:`, error);
            });
        return () => controller.abort();
    }, [src]);

    return code === undefined ? null : <CodeBlock code={code} language={language} />;
};
