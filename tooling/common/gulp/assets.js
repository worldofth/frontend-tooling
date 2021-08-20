const gulp = require('gulp')
const gsvgstore = require('gulp-svgstore')
const rename = require('gulp-rename')
const rev = require('gulp-rev')
const concat = require('gulp-concat')

function copy(src, dest) {
    return function copy() {
        return gulp.src(src).pipe(gulp.dest(dest))
    }
}

function combinedLibs(src, dest) {
    return function combinedLibs() {
        return gulp
            .src(src)
            .pipe(concat('libs.js'))
            .pipe(rev())
            .pipe(gulp.dest(dest))
            .pipe(rev.manifest('manifest.json'))
            .pipe(gulp.dest(dest))
    }
}

function svgStore({ src, dest }) {
    return function svgStore() {
        return gulp
            .src(src.basePath + src.svgicons)
            .pipe(gsvgstore())
            .pipe(
                rename({
                    basename: 'svgicons'
                })
            )
            .pipe(gulp.dest(src.basePath + 'assets/images/'))
    }
}

function copyAssets({ src, dest }) {
    let tasks = [
        // Fonts
        copy(src.basePath + src.fonts, dest.basePath + dest.fonts),

        // Images
        copy(src.basePath + src.images, dest.basePath + dest.images),

        // Single Vendor Files
        src.vendorSingleFiles.length
            ? copy(src.vendorSingleFiles, dest.basePath + dest.vendorjs)
            : false,

        // Vendor files combined into a libs.js file
        src.combinedLibsjsFiles.length
            ? combinedLibs(src.combinedLibsjsFiles, dest.basePath + dest.vendorjs)
            : false
    ]

    tasks = tasks.filter(Boolean)

    return gulp.parallel.apply(null, tasks)
}

function watchAssets({ src, dest }) {
    return function watchAssets() {
        // Fonts
        gulp.watch(
            src.basePath + src.fonts,
            { awaitWriteFinish: true },
            copy(src.basePath + src.fonts, dest.basePath + dest.fonts)
        )

        // Images
        gulp.watch(
            src.basePath + src.images,
            { awaitWriteFinish: true },
            copy(src.basePath + src.images, dest.basePath + dest.images)
        )

        watchSvgs({ src, dest })()
    }
}

function watchSvgs({ src, dest }) {
    return function watchSvgs() {
        gulp.watch(
            src.basePath + src.svgicons,
            { awaitWriteFinish: true },
            gulp.series(
                svgStore({ src, dest }),
                copy(src.basePath + src.images, dest.basePath + dest.images)
            )
        )
    }
}

module.exports = {
    copyAssets,
    watchAssets,
    watchSvgs,
    copy,
    combinedLibs,
    svgStore
}
