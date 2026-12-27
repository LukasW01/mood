import esbuild from "esbuild";
import process from "node:process";
import { sassPlugin } from "esbuild-sass-plugin";
import postcss from "postcss";
import autoprefixer from "autoprefixer";
import postcssPresetEnv from "postcss-preset-env";

const dev = process.argv.includes("--dev");

const options = {
  entryPoints: {
    app: "./src/app.ts",
    style: "./src/style.scss",
  },
  bundle: true,
  outdir: "dist/static",
  minify: true,
  sourcemap: true,
  metafile: true,
  target: ["es2025"],
  tsconfig: "tsconfig.json",
  plugins: [
    sassPlugin({
      async transform(source) {
        const { css } = await postcss([
          autoprefixer,
          postcssPresetEnv({ stage: 0 }),
        ]).process(source, { from: undefined });
        return css;
      },
    }),
  ],
};

if (dev) {
  const ctx = await esbuild.context(options);
  await ctx.watch();
} else {
  await esbuild.build(options).catch(() => process.exit(1));
}
