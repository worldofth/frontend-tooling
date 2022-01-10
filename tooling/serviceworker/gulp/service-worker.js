const gulp = require('gulp')
const fs = require('fs')
const replace = require('gulp-replace')

function serviceWorker({ src, dest }) {
    return function serviceWorker() {
        const cssManifestExists = fs.existsSync(dest.basePath + dest.css + 'manifest.json')
        if (!cssManifestExists) {
            console.error('CSS manifest does not exist')
            return
        }
        const cssManifest = JSON.parse(
            fs.readFileSync(dest.basePath + dest.css + 'manifest.json', 'utf8')
        )

        const jsManifestExists = fs.existsSync(dest.basePath + dest.js + 'manifest.json')
        if (!jsManifestExists) {
            console.error('js manifest does not exist')
            return
        }
        const jsManifest = JSON.parse(
            fs.readFileSync(dest.basePath + dest.js + 'manifest.json', 'utf8')
        )
        const cssPath = dest.basePath.replace('./public', '') + dest.css + cssManifest['main.css']
        const jsPath = jsManifest['main.js']
        const paths = `'${cssPath}',\n    '${jsPath}', `

        const jsVersionMatch = jsManifest['main.js'].match(/main\.([a-zA-Z0-9]*)\.js/)
        const cssVersionMatch = cssManifest['main.css'].match(/main-([a-zA-Z0-9]*)\.css/)
        const version = jsVersionMatch[1] + cssVersionMatch[1]

        return gulp
            .src(src.basePath + '/service-worker/*.js')
            .pipe(replace('%%version%%', version))
            .pipe(replace('%%cacheFiles%%', paths))
            .pipe(gulp.dest('./public/'))
    }
}

module.exports = {
    serviceWorker
}
