// import args from 'args'
import inquirer from 'inquirer'
import { createTooling } from './main'
import { program } from 'commander'
import { Component } from './component'

function parseArgumentsIntoOptions(rawArgs, cb) {
    program
        .command('create')
        .option('-b, --bundler <bundler>', 'Bundler option')
        .option('-sb, --story-book', 'Add storybook')
        .option('-fe, --frontend', 'add frontend')
        .option('-sw, --service-worker', 'add service worker')
        .option('-i, --install-deps', 'Install the project dependancies')
        .action(function () {
            cb('create', this.opts())
        })

    program
        .command('component <name>')
        .alias('cp')
        .action((name) => {
            cb('component', { name })
        })

    program.parseAsync(rawArgs)
}

// {
//     installDeps: true,
//     bundler: 'webpack',
//     storyBook: true,
//     frontend: true,
//     serviceWorker: true
// }

async function promptForMissingOptions(options) {
    const defaultBundler = 'Esbuild'

    const questions = []
    if (!options.bundler) {
        questions.push({
            type: 'list',
            name: 'bundler',
            message: 'Please choose which type of bundler you want to use',
            choices: ['Esbuild', 'Webpack'],
            default: defaultBundler
        })
    }

    if (!options.storyBook) {
        questions.push({
            type: 'confirm',
            name: 'storyBook',
            message: 'Do you wish to add storybook?',
            default: false
        })
    }

    if (!options.frontend) {
        questions.push({
            type: 'confirm',
            name: 'frontend',
            message: 'Do you want to add the frontend submodule?',
            default: false
        })
    }

    if (!options.serviceWorker) {
        questions.push({
            type: 'confirm',
            name: 'serviceWorker',
            message: 'Do you want to add the service worker build?',
            default: false
        })
    }

    if (!options.installDeps) {
        questions.push({
            type: 'confirm',
            name: 'installDeps',
            message: 'Do you want to install dependencies?',
            default: false
        })
    }

    const answers = await inquirer.prompt(questions)
    return {
        ...options,
        bundler: options.bundler || answers.bundler,
        storyBook: options.storyBook || answers.storyBook,
        frontend: options.frontend || answers.frontend,
        serviceWorker: options.serviceWorker || answers.serviceWorker,
        installDeps: options.installDeps || answers.installDeps
    }
}

export async function cli(args) {
    const cb = async (type, options) => {
        switch (type) {
            case 'create':
                options = await promptForMissingOptions(options)
                await createTooling(options)
                return
            case 'component':
                await Component(options)
                return
        }
    }

    parseArgumentsIntoOptions(args, cb)
}
