const gulp = require('gulp')
const webpackStream = require('webpack-stream')
const webpack = require('webpack')
const MinifyPlugin = require('babel-minify-webpack-plugin')
const { WebpackManifestPlugin } = require('webpack-manifest-plugin')
const { CleanWebpackPlugin } = require('clean-webpack-plugin')
const path = require('path')
const Dotenv = require('dotenv-webpack')

function webpackConfig({ src, dest }) {
    const config = {
        entry: src.basePath + src.js,
        output: {
            filename: 'main.[hash].js',
            chunkFilename: 'vendor[name].[hash].js',
            publicPath: dest.publicPath + dest.js,
            path: path.resolve(process.cwd(), dest.basePath + dest.js)
        },
        mode: 'development',
        devtool: 'source-map',
        module: {
            rules: [
                {
                    test: /\.js$/,
                    loader: 'babel-loader',
                    options: {
                        presets: [
                            [
                                '@babel/preset-env',
                                {
                                    modules: false
                                }
                            ]
                        ],
                        plugins: ['@babel/plugin-syntax-dynamic-import']
                    }
                }
            ]
        },
        plugins: [
            new Dotenv(),
            new webpack.ProgressPlugin(),
            new WebpackManifestPlugin({
                fileName: 'manifest.json',
                basePath: '/',
                map: function (input) {
                    input.name = input.name.replace('/', '')
                    return input
                }
            }),
            new CleanWebpackPlugin()
        ]
    }

    return config
}

function productionWebpackConfig(conf) {
    const baseConfig = webpackConfig(conf)
    baseConfig.mode = 'production'
    baseConfig.devtool = 'source-map'
    baseConfig.optimization = {
        minimize: true,
        minimizer: [
            new MinifyPlugin(
                {},
                {
                    comments: false
                }
            )
        ]
    }

    baseConfig.plugins.push(new webpack.HashedModuleIdsPlugin())

    return baseConfig
}

function buildJS({ isProduction, src, dest }) {
    let config
    if (isProduction) {
        config = productionWebpackConfig({ src, dest })
    } else {
        config = webpackConfig({ src, dest })
    }

    return function buildJS() {
        return gulp
            .src(config.entry)
            .pipe(
                webpackStream(config, webpack, (err) => {
                    err && console.error(err)
                })
            )
            .pipe(gulp.dest(dest.basePath + dest.js))
    }
}

function watchJS({ isProduction, src, dest }) {
    return function watchJS() {
        gulp.watch(
            src.watchJs,
            {
                awaitWriteFinish: true
            },
            buildJS({ isProduction, src, dest })
        )
    }
}

module.exports = {
    buildJS,
    watchJS
}
