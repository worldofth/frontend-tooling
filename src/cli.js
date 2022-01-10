import args from 'args'
import inquirer from 'inquirer'
import { createTooling } from './main'

function parseArgumentsIntoOptions(rawArgs) {
    args.option('install', 'Automatically install dependancies')
        .option('bundler', 'Select js bundler')
        .option('storybook', 'add storybook')
        .option('frontend', 'add frontend submodule')
        .option('serviceworker', 'add service worker build')
        .option('yes', 'Skip prompts')

    const options = args.parse(rawArgs, {
        name: 'create-atlas'
    })

    return {
        skipPrompts: options.yes || false,
        bundler: options.bundler,
        runInstall: options.install || false,
        includeStorybook: options.storybook,
        includeFrontendSubmodule: options.frontend,
        includeServiceWorkerBuild: options.serviceworker
    }
}

async function promptForMissingOptions(options) {
    const defaultBundler = 'Esbuild'
    if (options.skipPrompts) {
        return {
            ...options,
            bundler: options.bundler || defaultBundler
        }
    }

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

    if (!options.includeStorybook) {
        questions.push({
            type: 'confirm',
            name: 'includeStorybook',
            message: 'Do you wish to add storybook?',
            default: false
        })
    }

    if (!options.includeFrontendSubmodule) {
        questions.push({
            type: 'confirm',
            name: 'includeFrontendSubmodule',
            message: 'Do you want to add the frontend submodule?',
            default: false
        })
    }

    if (!options.includeServiceWorkerBuild) {
        questions.push({
            type: 'confirm',
            name: 'includeServiceWorkerBuild',
            message: 'Do you want to add the service worker build?',
            default: false
        })
    }

    const answers = await inquirer.prompt(questions)
    return {
        ...options,
        bundler: options.bundler || answers.bundler,
        includeStorybook: options.includeStorybook || answers.includeStorybook,
        includeFrontendSubmodule:
            options.includeFrontendSubmodule || answers.includeFrontendSubmodule,
        includeServiceWorkerBuild:
            options.includeServiceWorkerBuild || answers.includeServiceWorkerBuild
    }
}

export async function cli(args) {
    let options = parseArgumentsIntoOptions(args)
    options = await promptForMissingOptions(options)
    await createTooling(options)
}
