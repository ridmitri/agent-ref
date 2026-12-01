const esbuild = require('esbuild');

const production = process.argv.includes('--production');
const watch = process.argv.includes('--watch');
const fallbackLocation = 'src/extension.ts:1:1';

const problemMatcherPlugin = {
  name: 'agent-ref-problem-matcher',
  setup(build) {
    build.onStart(() => {
      console.log('[watch] build started');
    });

    build.onEnd((result) => {
      for (const error of result.errors) {
        const location = error.location;
        const file = location?.file || fallbackLocation.split(':')[0];
        const line = location?.line || 1;
        const column = location?.column === undefined ? 1 : location.column + 1;
        console.error(`✘ [ERROR] ${error.text}`);
        console.error(`    ${file}:${line}:${column}:`);
      }

      console.log('[watch] build finished');
    });
  },
};

async function main() {
  const context = await esbuild.context({
    entryPoints: ['src/extension.ts'],
    bundle: true,
    format: 'cjs',
    platform: 'node',
    target: 'es2020',
    outfile: 'dist/extension.js',
    external: ['vscode'],
    minify: production,
    sourcemap: !production,
    sourcesContent: false,
    logLevel: 'silent',
    plugins: [problemMatcherPlugin],
  });

  if (watch) {
    await context.watch();
    return;
  }

  try {
    const result = await context.rebuild();
    if (result.errors.length > 0) {
      process.exitCode = 1;
    }
  } finally {
    await context.dispose();
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
