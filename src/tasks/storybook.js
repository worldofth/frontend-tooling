import chalk from 'chalk'
import fs from 'fs'
import { promisify } from 'util'
import { copyToolingFiles } from './util'

const exists = promisify(fs.exists)
const writeFile = promisify(fs.writeFile)
const appendFile = promisify(fs.appendFile)
const readFile = promisify(fs.readFile)

async function appendStorybookGulpfile(options) {
    try {
        const gulpfile = await readFile(options.basePath + '/storybook/gulpfile.js')

        if (await exists(options.targetDirectory + '/gulpfile.js')) {
            await appendFile(options.targetDirectory + '/gulpfile.js', gulpfile)
        } else {
            await writeFile(options.targetDirectory + '/gulpfile.js', gulpfile)
        }
    } catch (err) {
        console.error('%s Failed to add storybook gulp tasks', chalk.red.bold('ERROR'))
        console.error(err)
        process.exit(1)
    }
}

export function storybookTasks(options) {
    return [
        {
            title: 'Copy Storybook files',
            task: () =>
                copyToolingFiles(options.storybookDirectory, options.targetDirectory, [
                    '.gitignore',
                    'package.json',
                    'gulpfile.js'
                ]),
            enabled: () => options.storyBook
        },
        {
            title: 'Add Storybook gulp tasks',
            task: () => appendStorybookGulpfile(options),
            enabled: () => options.storyBook
        }
    ]
}

export function storybookPackageJson(options) {
    if (!options.storyBook) {
        return ''
    }

    return options.basePath + '/storybook/package.json'
}
