import type { Grammar } from "../types"

export const go: Grammar = {
  keywords: [
    "break", "case", "chan", "const", "continue", "default", "defer",
    "else", "fallthrough", "for", "func", "go", "goto", "if", "import",
    "interface", "map", "package", "range", "return", "select",
    "struct", "switch", "type", "var",
    "true", "false", "nil", "iota",
  ],

  rules: [
    ["whitespace", /\s+/y],
    ["comment", /\/\/.*|\/\*[\s\S]*?\*\//y],
    ["error", /\/\*[\s\S]*/y],
    ["string", /"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|`[^`]*`/y],
    ["error", /"(?:\\.|[^"\\\n])*|'(?:\\.|[^'\\\n])*|`[^`]*/y],
    ["number", /(?:0[xXbBoO][\da-fA-F_]+|\d[\d_]*(?:\.\d*)?(?:[eE][+-]?\d+)?)i?(?![\w$])/y],
    ["error", /\d[\w$]*/y],
    ["word", /[A-Za-z_]\w*/y],
    ["punctuation", /[{}()[\];,.]/y],
    ["operator", /[+\-*/%=<>!&|^~?:]+/y],
],
};
