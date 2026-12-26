const esbuild = require('esbuild')
esbuild.buildSync({
 entryPoints: ['src/walk.mjs', 'src/viewer.mjs'], outdir: '.',
 nodePaths: [require('path').resolve(require.resolve('three'),'../../..')],
 bundle: true, minify: true, target: 'es2022', format: 'iife'
})
