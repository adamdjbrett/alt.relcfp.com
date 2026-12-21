"use strict";

// Normalise typographic punctuation to ASCII.
// Non-Latin scripts and accented characters aren't modified.
const REPLACEMENTS = [
  [/[\u201C\u201D]/g, '"'],
  [/[\u2018\u2019]/g, "'"],
  [/\u2014/g, "--"],
  [/\u2013/g, "-"],
  [/\u2026/g, "..."],
  [/\u00A0/g, " "]
];

function asciiPunct(str) {
  if (typeof str !== "string") return str;
  let out = str;
  for (const [pattern, replacement] of REPLACEMENTS) {
    out = out.replace(pattern, replacement);
  }
  return out;
}

module.exports = { asciiPunct };
