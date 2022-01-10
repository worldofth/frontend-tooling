const { serviceWorker } = require('./gulp/service-worker')

gulp.task('serviceWorker', serviceWorker(config))
