const fs = require("node:fs/promises");
const path = require("node:path");

const ROOT = __dirname;
const DIST_DIR = path.join(ROOT, "dist");
const FILES_TO_COPY = ["index.html", "styles.css", "app.js"];

async function build() {
  await fs.rm(DIST_DIR, { recursive: true, force: true });
  await fs.mkdir(DIST_DIR, { recursive: true });

  await Promise.all(
    FILES_TO_COPY.map(async (fileName) => {
      try {
        await fs.copyFile(path.join(ROOT, fileName), path.join(DIST_DIR, fileName));
      } catch (error) {
        throw new Error(
          `Failed to copy ${fileName} to dist: ${
            error instanceof Error ? error.message : String(error)
          }`
        );
      }
    })
  );

  process.stdout.write("Built static files to dist/\n");
}

build().catch((error) => {
  process.stderr.write(`${error instanceof Error ? error.message : String(error)}\n`);
  process.exit(1);
});
