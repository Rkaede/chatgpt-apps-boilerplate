import * as esbuild from "esbuild";
import tailwindPlugin from "esbuild-plugin-tailwindcss";

const watch = process.argv.includes("--watch");

const commonOptions = {
  bundle: true,
  loader: { ".tsx": "tsx", ".ts": "ts", ".css": "css" },
  jsx: "automatic",
  platform: "browser",
  target: "es2020",
  minify: !watch,
  sourcemap: true,
  plugins: [tailwindPlugin()],
};

const buildOptions = {
  ...commonOptions,
  entryPoints: ["src/store-list/index.tsx"],
  outfile: "dist/store-list.js",
};

if (watch) {
  const ctx = await esbuild.context(buildOptions);
  await ctx.watch();
  console.log("Watching for changes...");
} else {
  try {
    await esbuild.build(buildOptions);
    console.log("store-list.js built successfully");
    console.log("\nBuild completed!");
  } catch (error) {
    console.error("Build failed:", error);
    process.exit(1);
  }
}
