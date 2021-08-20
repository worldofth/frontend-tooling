module.exports = {
    stories: [
        '../resources/docs/**/*.stories.mdx',
        '../resources/components/**/*.stories.@(js|jsx|ts|tsx|mdx)',
        '../resources/blocks/**/*.stories.@(js|jsx|ts|tsx)',
        '../resources/pages/**/*.stories.@(js|jsx|ts|tsx)'
    ],
    addons: [
        '@storybook/addon-links',
        '@storybook/addon-essentials',
        '@storybook/addon-a11y',
        '@whitespace/storybook-addon-html'
    ],
    webpackFinal: async (config, { configType }) => {
        // `configType` has a value of 'DEVELOPMENT' or 'PRODUCTION'

        config.module.rules.push({
            test: /\.scss$/,
            use: [
                'style-loader',
                {
                    loader: 'css-loader',
                    options: { url: false }
                },
                {
                    loader: 'postcss-loader',
                    options: {
                        postcssOptions: {
                            plugins: ['postcss-easing-gradients']
                        }
                    }
                },
                {
                    loader: 'sass-loader',
                    options: {
                        // Prefer `dart-sass`
                        implementation: require('sass')
                    }
                }
            ]
        })

        return config
    }
}
