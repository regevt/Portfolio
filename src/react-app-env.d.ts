/// <reference types="react-scripts" />


declare module '*.css';
// Source files shown in code blocks. The build serves them as files, so importing one gives its URL.
declare module '*.py' { const src: string; export default src; }
declare module '*.c' { const src: string; export default src; }
declare module '*.h' { const src: string; export default src; }
declare module '*.cpp' { const src: string; export default src; }
declare module '*.hpp' { const src: string; export default src; }
declare module '*.ino' { const src: string; export default src; }
declare module '*.asm' { const src: string; export default src; }
declare module '*.s' { const src: string; export default src; }
declare module '*.sh' { const src: string; export default src; }
declare module '*.txt' { const src: string; export default src; }
