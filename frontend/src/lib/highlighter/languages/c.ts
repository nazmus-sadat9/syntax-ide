import type { Grammar } from "../types"

export const c: Grammar = {
  keywords: [
    "auto", "break", "case", "char", "const", "continue", "default",
    "do", "double", "else", "enum", "extern", "float", "for", "goto",
    "if", "inline", "int", "long", "register", "restrict", "return",
    "short", "signed", "sizeof", "static", "struct", "switch",
    "typedef", "union", "unsigned", "void", "volatile", "while",
    "bool", "true", "false", "NULL",
  ],

  rules: [
    ["whitespace", /\s+/y],
    ["comment", /\/\/.*|\/\*[\s\S]*?\*\//y],
    ["error", /\/\*[\s\S]*/y],
    ["preprocessor", /#\s*[A-Za-z]+/y],
    ["string", /"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'/y],
    ["error", /"(?:\\.|[^"\\\n])*|'(?:\\.|[^'\\\n])*/y],
    ["number", /(?:0[xX][\da-fA-F](?:'?[\da-fA-F])*|0[bB][01](?:'?[01])*|\d(?:'?\d)*(?:\.\d*)?(?:[eE][+-]?\d+)?)[uUlLfFzZ]*(?![\w$])/y],
    ["error", /\d[\w$]*/y],
    ["word", /[A-Za-z_]\w*/y],
    ["punctuation", /[{}()[\];,.]/y],
    ["operator", /[+\-*/%=<>!&|^~?:]+/y],
],
};
