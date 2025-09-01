const { getDefaultConfig } = require("metro-config");

// metro.config.js
module.exports = {
  transformer: {
    babelTransformerPath: require.resolve("react-native-svg-transformer"),
  },
  resolver: {
    assetExts: ["png", "jpg", "jpeg", "gif", "bmp", "tiff", "webp", "ico"],
    sourceExts: ["js", "jsx", "ts", "tsx", "svg"],
  },
};
