module.exports = {
  plugins: [
    require("nativewind/postcss"),  // No need for extra brackets
    require("tailwindcss"),
    require('autoprefixer'),
    require('postcss-css-variables'),
    require('postcss-color-functional-notation'),
    require('postcss-calc')({
      warnWhenCannotResolve: true,
    }),
    require('postcss-nested')({
      bubble: ["selector"],
    }),
  ],
};
