const path = require("path");

module.exports = {
  plugins: {
    "postcss-import": {
      resolve(id) {
        if (id.startsWith("@/")) {
          return path.resolve(__dirname, "src", id.slice(2));
        }
        return id;
      },
    },
    "postcss-mixins": {},
    "postcss-simple-vars": {},
    "postcss-nested": {},
    "autoprefixer": {
      flexbox: "no-2009",
      grid: "autoplace",
    },
    "cssnano": process.env.NODE_ENV === "production" ? { preset: "default" } : false,
  },
};
