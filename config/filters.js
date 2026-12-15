"use strict";

const { asciiPunct } = require("./ascii-punct");

const SUMMARY_MAX = 250;
const SUMMARY_CUT = 247;

function summary250(str) {
  if (typeof str !== "string") return "";
  let text = asciiPunct(str).replace(/\s+/g, " ").trim();
  if (text.length <= SUMMARY_MAX) return text;
  let cut = text.slice(0, SUMMARY_CUT);
  const lastSpace = cut.lastIndexOf(" ");
  if (lastSpace > -1) cut = cut.slice(0, lastSpace);
  cut = cut.replace(/[,;:\-\s]+$/, "");
  return cut + "...";
}

// Counts words in rendered HTML
function wordCount(html) {
  if (typeof html !== "string" || !html) return 0;
  const text = html.replace(/<[^>]+>/g, " ");
  const matches = text.match(/\S+/g);
  return matches ? matches.length : 0;
}

// Fallback for posts that don't set `displayDate` explicitly.
function dateDisplay(d) {
  if (!d) return "";
  if (typeof d === "string") return d.slice(0, 10);
  return d.toISOString().slice(0, 10);
}

module.exports = function (eleventyConfig) {
  eleventyConfig.addFilter("dateDisplay", dateDisplay);

  eleventyConfig.addFilter("head", (array, n) => {
    if (!Array.isArray(array)) return [];
    return array.slice(0, n);
  });

  eleventyConfig.addFilter("asciiPunct", asciiPunct);
  eleventyConfig.addFilter("summary250", summary250);
  eleventyConfig.addFilter("wordCount", wordCount);

  eleventyConfig.addFilter("wordsFmt", (n, locale) => `${Number(n).toLocaleString(locale || "en-US")} words`);
};
