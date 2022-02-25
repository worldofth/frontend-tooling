import { copyToolingFiles } from './util'
import chalk from 'chalk'
import fs from 'fs'
import { promisify } from 'util'

const exists = promisify(fs.exists)
const writeFile = promisify(fs.writeFile)
const appendFile = promisify(fs.appendFile)
const readFile = promisify(fs.readFile)

async function appendServiceWorkerGulpfile(options) {
    try {
        const gulpfile = await readFile(options.basePath + '/serviceworker/gulpfile.js')

        if (await exists(options.targetDirectory + '/gulpfile.js')) {
            await appendFile(options.targetDirectory + '/gulpfile.js', gulpfile)
        } else {
            await writeFile(options.targetDirectory + '/gulpfile.js', gulpfile)
        }
    } catch (err) {
        console.error('%s Failed to add service worker gulp tasks', chalk.red.bold('ERROR'))
        console.error(err)
        process.exit(1)
    }
}

export function serviceWorkerTasks(options) {
    return [
        {
            title: 'Copy Service Worker files',
            task: () =>
                copyToolingFiles(options.serviceWorkerDirectory, options.targetDirectory, [
                    '.gitignore',
                    'package.json',
                    'gulpfile.js'
                ]),
            enabled: () => options.serviceWorker
        },
        {
            title: 'Add Service Worker gulp tasks',
            task: () => appendServiceWorkerGulpfile(options),
            enabled: () => options.serviceWorker
        }
    ]
}

export function serviceWorkerPackageJson(options) {
    if (!options.serviceWorker) {
        return ''
    }

    return options.basePath + '/serviceworker/package.json'
}
