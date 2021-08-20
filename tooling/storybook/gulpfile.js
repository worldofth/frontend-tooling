const { spawn } = require('child_process')

function startStorybook() {
    spawn('npm', ['run', 'storybook'], {
        stdio: 'inherit'
    })
}

gulp.task('serv', gulp.parallel(watchSvgs(config), startStorybook))
gulp.task('preStorybookBuild', svgStore(config))
