const esbuild = require('esbuild')
const rimraf = require('rimraf')

module.exports = {
    EsBuild
}

function EsBuild({ isProduction, src, dest }, watch) {
    const config = {
        entryPoints: src.js,
        bundle: true,
        splitting: true,
        sourcemap: true,
        format: 'esm',
        entryNames: '[name].[hash]',
        chunkNames: 'vendor.[name].[hash]',
        minify: isProduction,
        outdir: dest.basePath + dest.js,
        legalComments: 'eof',
        metafile: true,
        external: ['*.svg', '*.png', '*.jpg']
    }

    if (watch) {
        config.watch = {
            onRebuild(error) {
                if (error) console.error('watch build failed:', error)
                else console.log('watch build succeeded')
            }
        }
    }

    return function EsBuild(done) {
        rimraf(dest.basePath + dest.js + '/*', [], () => {})
        esbuild
            .build(config)
            .then((result) => {
                manifest(result, src.js, dest.basePath + dest.js).then(done)
            })
            .catch(() => done())
    }
}

function manifest(result, entry, path) {
    return new Promise((res) => {
        const mainifest = {}

        const outputMeta = result.metafile.outputs
        const outputKeys = Object.keys(outputMeta)

        const entryMap = Object.keys(entry).reduce((acc, key) => {
            acc[entry[key].replace('./', '')] = key
            return acc
        }, {})

        outputKeys.forEach((outputKey) => {
            if (outputMeta[outputKey].entryPoint) {
                if (!outputKey.match(/vendor/)) {
                    const key = entryMap[outputMeta[outputKey].entryPoint] + '.js'
                    mainifest[key] = outputKey.replace('public/', '/')
                }
            }
        })

        require('fs').writeFileSync(path + '/manifest.json', JSON.stringify(mainifest, null, 4))
        res()
    })
}
