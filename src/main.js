import chalk from 'chalk'
import fs from 'fs'
import ncp from 'ncp'
import path from 'path'
import { promisify } from 'util'
import execa from 'execa'
import Listr from 'listr'
import { projectInstall } from 'pkg-install'

const access = promisify(fs.access)
const writeFile = promisify(fs.writeFile)
const copy = promisify(ncp)

const fileFilterList = ['.gitignore', 'package.json']

async function copyToolingFiles(options) {
    return copy(options.toolingDirectory, options.targetDirectory, {
        clobber: false,
        filter: (name) => !fileFilterList.some(str => name.includes(str))
    })
}

// async function initGit(options) {
//     const result = await execa('git', ['init'], {
//         cwd: options.targetDirectory,
//         stdio: 'inherit'
//     })

//     if(result.failed) {
//         return Promise.reject(new Error('Failed to initialize Git'))
//     }
// }

async function addNvmrc(options) {
    try {
        const path = path.resolve(options.targetDirectory, '.nvmrc')
        await writeFile(path, process.version)
    } catch (err) {
        console.error('%s Failed to create .nvmrc file', chalk.red.bold('ERROR'))
        process.exit(1)
    }
}

export async function createTooling(options) {
    options = {
        ...options,
        targetDirectory: options.targetDirectory || process.cwd()
    }

    const currentFileUrl = import.meta.url
    const templateDirectory = path.resolve(
        new URL(currentFileUrl).pathname,
        '../../templates',
        options.template.toLowerCase()
    )

    options.templateDirectory = templateDirectory

    try {
        await access(templateDirectory, fs.constants.R_OK)
    } catch (err) {
        console.error('%s Invalid template name', chalk.red.bold('ERROR'))
        process.exit(1)
    }

    const tasks = new Listr([
        {
            title: 'Copy project files',
            task: () => copyTemplateFile(options)
        },
        {
            title: 'Initialize git',
            task: () => initGit(options),
            enabled: () => options.git
        },
        {
            title: 'Install dependencies',
            task: () => projectInstall({
                cwd: options.targetDirectory
            }),
            skip: () => !options.runInstall ? 'Pass --install to automatically install dependancies' : undefined
        }
    ])

    await tasks.run()

    console.log('%s Project ready', chalk.green.bold('DONE'))
    return true
}