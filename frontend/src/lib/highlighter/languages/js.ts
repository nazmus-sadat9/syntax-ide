import type { Grammar } from "../types"

export const js: Grammar = {
  keywords: [
    "const", "let", "var", "function", "return", "if", "else",
    "for", "while", "break", "continue", "switch", "case",
    "new", "class", "extends", "import", "export", "from",
    "default", "async", "await", "try", "catch", "throw",
    "true", "false", "null", "undefined", "this",
  ],

  rules: [
    ["whitespace", /\s+/y],
    ["comment", /\/\/.*|\/\*[\s\S]*?\*\//y],
    ["error", /\/\*[\s\S]*/y],
    ["string", /"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|`(?:\\.|[^`\\])*`/y],
    ["error", /"(?:\\.|[^"\\\n])*|'(?:\\.|[^'\\\n])*|`(?:\\.|[^`\\])*/y],
    ["number", /(?:0[xXbBoO][\da-fA-F_]+|\d[\d_]*(?:\.\d+)?(?:[eE][+-]?\d+)?)n?(?![\w$])/y],
    ["error", /\d[\w$]*/y],
    ["word", /[A-Za-z_$][\w$]*/y],
    ["punctuation", /[{}()[\];,.]/y],
    ["operator", /[+\-*/%=<>!&|^~?:]+/y],
  ],
};
