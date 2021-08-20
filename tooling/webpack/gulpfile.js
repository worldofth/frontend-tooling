'use strict'

const gulp = require('gulp')
const { copyAssets, svgStore, watchSvgs, watchAssets } = require('./gulp/assets')
const { buildCss, watchCss } = require('./gulp/css')
const { buildJS, watchJS } = require('./gulp/webpack')
const { existsSync } = require('fs')

let config = {
    isProduction: true,
    src: {
        basePath: './resources/',

        // assets
        fonts: 'assets/fonts/*.*',
        svgicons: 'assets/svgicons/*.svg',
        images: 'assets/img/**/*.*',
        vendorSingleFiles: [],
        combinedLibsjsFiles: [],

        // css
        scssFiles: 'assets/sass/**/*.scss',
        scssMain: 'assets/sass/style.scss',

        // js
        js: 'assets/js/index.js',
        watchJs: './resources/assets/js/**/*.*'
    },
    dest: {
        basePath: './public/assets/',
        publicPath: '/assets/',

        //assets
        fonts: 'fonts/',
        images: 'img/',
        vendorjs: 'vendor/',

        //css
        css: 'css/',

        //js
        js: 'js/'
    }
}

if (existsSync('./build-options.js')) {
    const buildOptions = require('./build-options.js')
    config = Object.assign(config, buildOptions)
}

const build = gulp.parallel(
    buildJS(config),
    buildCss(config),
    gulp.series(svgStore(config), copyAssets(config))
)
const watch = gulp.parallel(
    watchJS(config),
    watchCss(config),
    watchAssets(config)
)

gulp.task('watch', watch)
gulp.task('build', build)
gulp.task('default', build)
