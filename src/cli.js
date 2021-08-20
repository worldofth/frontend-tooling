import args from 'args'
import inquirer from 'inquirer'
import { createTooling } from './main'

function parseArgumentsIntoOptions(rawArgs) {
    args
        .option('install', 'Automatically install dependancies')
        .option('bundler', 'Select js bundler')
        .option('storybook', 'include storybook')
        .option('resources', 'Add resources folder structure')
        .option('yes', 'Skip prompts')

    const options = args.parse(rawArgs, {
        name: 'create-tooling'
    })

    return {
        skipPrompts: options.yes || false,
        bundler: options.bundler,
        runInstall: options.install || false,
        includeStorybook: options.storybook,
        addResourcesStructure: options.resources
    }
}

async function promptForMissingOptions(options) {
    const defaultBundler = 'Esbuild'
    if(options.skipPrompts){
        return {
            ...options,
            bundler: options.bundler || defaultBundler
        }
    }

    const questions = []
    if(!options.bundler) {
        questions.push({
            type: 'list',
            name: 'bundler',
            message: 'Please choose which type of bundler you want to use',
            choices: ['Esbuild', 'Webpack'],
            default: defaultBundler
        })
    }

    if(!options.addResourcesStructure) {
        questions.push({
            type: 'confirm',
            name: 'addResourcesStructure',
            message: 'Do you wish to add a basic resources folder structure?',
            default: false
        })
    }

    if(!options.includeStorybook) {
        questions.push({
            type: 'confirm',
            name: 'includeStorybook',
            message: 'Do you wish to add storybook?',
            default: false
        })
    }

    const answers = await inquirer.prompt(questions)
    return {
        ...options,
        bundler: options.bundler || answers.bundler,
        includeStorybook: options.includeStorybook || answers.includeStorybook,
        addResourcesStructure: options.addResourcesStructure || answers.addResourcesStructure
    }
}

export async function cli(args) {
    let options = parseArgumentsIntoOptions(args)
    options = await promptForMissingOptions(options)
    console.log(options)
    // await createTooling(options)
}