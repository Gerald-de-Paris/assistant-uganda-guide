// Eleventy settings for the Assistant Uganda guide.
// Pages that are NOT converted yet stay as plain .html files and are copied across untouched.
// As soon as a page has a matching .njk file, the .njk version is used instead.
const fs = require("fs");

module.exports = function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy("og-preview.png");
  eleventyConfig.addPassthroughCopy("og-preview.svg");
  eleventyConfig.addPassthroughCopy("site-status.js");

  for (const file of fs.readdirSync(".")) {
    if (file.endsWith(".html") && !fs.existsSync(file.replace(/\.html$/, ".njk"))) {
      eleventyConfig.addPassthroughCopy(file);
    }
  }

  return {
    templateFormats: ["njk"],
    htmlTemplateEngine: "njk",
    dir: { input: ".", output: "_site", includes: "_includes", data: "_data" },
  };
};
