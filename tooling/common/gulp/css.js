const gulp = require('gulp')
const sass = require('gulp-sass')(require('sass'))
const postcss = require('gulp-postcss')
const autoprefixer = require('autoprefixer')
const easingGradients = require('postcss-easing-gradients')
const csso = require('postcss-csso')
const sourcemaps = require('gulp-sourcemaps')
const rev = require('gulp-rev')
const rimraf = require('rimraf')

function productionScss({ src, dest }) {
    return function productionScss() {
        return gulp
            .src(src.basePath + src.scssMain)
            .pipe(sourcemaps.init())
            .pipe(sass.sync().on('error', sass.logError))
            .pipe(postcss([autoprefixer, easingGradients, csso]))
            .pipe(sourcemaps.write('./'))
            .pipe(rev())
            .pipe(gulp.dest(dest.basePath + dest.css))
            .pipe(rev.manifest('manifest.json'))
            .pipe(gulp.dest(dest.basePath + dest.css))
    }
}

function scss({ src, dest }) {
    return function scss() {
        return gulp
            .src(src.basePath + src.scssMain)
            .pipe(sourcemaps.init())
            .pipe(sass.sync().on('error', sass.logError))
            .pipe(postcss([autoprefixer, easingGradients]))
            .pipe(sourcemaps.write('./'))
            .pipe(gulp.dest(dest.basePath + dest.css))
    }
}

function clearCss(dest) {
    return function clearCss(done) {
        rimraf(dest + '/*.*', done)
    }
}

function buildCss({ isProduction, src, dest }) {
    return isProduction
        ? gulp.series(clearCss(dest.basePath + dest.css), productionScss({ src, dest }))
        : gulp.series(clearCss(dest.basePath + dest.css), scss({ src, dest }))
}

function watchCss({ isProduction, src, dest }) {
    const build = buildCss({ isProduction, src, dest })

    return function watchCss() {
        gulp.watch(
            src.basePath + src.scssFiles,
            {
                awaitWriteFinish: true
            },
            build
        )
    }
}

module.exports = {
    buildCss,
    watchCss
}
