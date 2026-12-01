import hljs from "highlight.js/lib/core";
import arduino from "highlight.js/lib/languages/arduino";
import bash from "highlight.js/lib/languages/bash";
import c from "highlight.js/lib/languages/c";
import cpp from "highlight.js/lib/languages/cpp";
import javascript from "highlight.js/lib/languages/javascript";
import json from "highlight.js/lib/languages/json";
import python from "highlight.js/lib/languages/python";
import typescript from "highlight.js/lib/languages/typescript";
import x86asm from "highlight.js/lib/languages/x86asm";

// Only the languages registered here are bundled. To color another one, import it from
// highlight.js/lib/languages and register it. Each also answers to its usual aliases
// (py, ts, js, sh, h, hpp, ino, ...).
hljs.registerLanguage("arduino", arduino);
hljs.registerLanguage("bash", bash);
hljs.registerLanguage("c", c);
hljs.registerLanguage("cpp", cpp);
hljs.registerLanguage("javascript", javascript);
hljs.registerLanguage("json", json);
hljs.registerLanguage("python", python);
hljs.registerLanguage("typescript", typescript);
hljs.registerLanguage("x86asm", x86asm);

/** The code as highlighted HTML (escaped by highlight.js), or undefined when the language isn't registered. */
export const highlight = (code: string, language?: string): string | undefined => {
    if (!language || !hljs.getLanguage(language)) return undefined;
    return hljs.highlight(code, { language, ignoreIllegals: true }).value;
};
