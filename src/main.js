import chalk from 'chalk'
import fs from 'fs'
import path from 'path'
import { promisify } from 'util'
import Listr from 'listr'
import { projectInstall } from 'pkg-install'
import execa from 'execa'

import {
    copyToolingFiles,
    addNvmrc,
    setupPackageJson,
    appendStorybookGulpfile,
    appendServiceWorkerGulpfile
} from './tasks'

const access = promisify(fs.access)

export async function createTooling(options) {
    options = {
        ...options,
        targetDirectory: options.targetDirectory || process.cwd()
    }

    const currentFileUrl = import.meta.url

    const basePath = path.resolve(new URL(currentFileUrl).pathname, '../../tooling')
    options.basePath = basePath

    const toolingDirectory = path.resolve(basePath, options.bundler.toLowerCase())
    options.toolingDirectory = toolingDirectory

    try {
        await access(toolingDirectory, fs.constants.R_OK)
    } catch (err) {
        console.error('%s Invalid template name', chalk.red.bold('ERROR'))
        process.exit(1)
    }

    const commonDirectory = path.resolve(basePath, 'common')
    options.commonDirectory = commonDirectory

    const storybookDirectory = path.resolve(basePath, 'storybook')
    options.storybookDirectory = storybookDirectory

    const serviceWorkerDirectory = path.resolve(basePath, 'serviceworker')
    options.serviceWorkerDirectory = serviceWorkerDirectory

    const tasks = new Listr([
        {
            title: 'Copy common files',
            task: () => copyToolingFiles(options.commonDirectory, options.targetDirectory)
        },
        {
            title: 'Copy Bundler files',
            task: () => copyToolingFiles(options.toolingDirectory, options.targetDirectory)
        },
        {
            title: 'Copy Storybook files',
            task: () =>
                copyToolingFiles(options.storybookDirectory, options.targetDirectory, [
                    '.gitignore',
                    'package.json',
                    'gulpfile.js'
                ]),
            enabled: () => options.includeStorybook
        },
        {
            title: 'Add Storybook gulp tasks',
            task: () => appendStorybookGulpfile(options),
            enabled: () => options.includeStorybook
        },
        {
            title: 'Copy Service Worker files',
            task: () =>
                copyToolingFiles(options.serviceWorkerDirectory, options.targetDirectory, [
                    '.gitignore',
                    'package.json',
                    'gulpfile.js'
                ]),
            enabled: () => options.includeServiceWorkerBuild
        },
        {
            title: 'Add Service Worker gulp tasks',
            task: () => appendServiceWorkerGulpfile(options),
            enabled: () => options.includeServiceWorkerBuild
        },
        {
            title: 'Add .nvmrc using current node version: ' + process.version,
            task: () => addNvmrc(options)
        },
        {
            title: 'Add frontend submodule',
            task: () =>
                execa('git', [
                    'submodule',
                    'add',
                    'git@github.com:the-escape/frontend.git',
                    'resources'
                ]).then((results) => {
                    if (results.exitCode !== 0) {
                        console.log(results)
                    }
                }),
            enabled: () => options.includeFrontendSubmodule
        },
        {
            title: 'setup package.json',
            task: () => setupPackageJson(options)
        },
        {
            title: 'Install dependencies',
            task: () =>
                projectInstall({
                    cwd: options.targetDirectory
                }),
            skip: () =>
                !options.runInstall
                    ? 'Pass --install to automatically install dependancies'
                    : undefined
        }
    ])

    await tasks.run()

    // add a message to add stuff to .gitignore
    console.log('')
    console.log('%s', chalk.yellow.bold('Finishing Steps'))
    console.log('==================')
    console.log('Add the following to your .gitignore')
    console.log('build-options.js')
    if (options.includeFrontendSubmodule) {
        console.log('')
        console.log('%s', chalk.yellow('Remeber to create a new branch for the frontend submodule'))
        console.log('cd resources && git checkout -b %projectname%')
    }
    console.log('')
    console.log('%s Project ready', chalk.green.bold('DONE'))
    console.log('')
    return true
}
