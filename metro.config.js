const { getDefaultConfig } = require("expo/metro-config");
const { withNativeWind } = require("nativewind/metro");

const config = getDefaultConfig(__dirname);

// Make sure the input path matches exactly where your global.css is!
module.exports = withNativeWind(config, { input: "./src/global.css" });