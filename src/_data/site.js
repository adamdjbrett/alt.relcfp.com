const config = require("../../theme.config.js");

module.exports = {
  ...config,
  year: new Date().getFullYear()
};
