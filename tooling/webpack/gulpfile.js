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

        //storybook
        staticAssets: 'assets/',

        // assets
        fonts: 'assets/fonts/*.*',
        svgicons: 'assets/svgicons/*.svg',
        images: 'assets/images/**/*.*',
        vendorSingleFiles: [],
        combinedLibsjsFiles: [],

        // css
        scssFiles: 'components/**/*.scss',
        scssMain: 'components/main.scss',

        // js
        js: 'components/index.js',
        watchJs: './resources/components/**/*.*'
    },
    dest: {
        basePath: './public/application/themes/the_escape/assets/',
        publicPath: '/application/themes/the_escape/assets/',

        //assets
        fonts: 'fonts/',
        images: 'images/',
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
const watch = gulp.parallel(watchJS(config), watchCss(config), watchAssets(config))

gulp.task('watch', watch)
gulp.task('build', build)
gulp.task('default', build)
