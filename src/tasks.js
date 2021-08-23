import chalk from 'chalk'
import fs from 'fs'
import ncp from 'ncp'
import path from 'path'
import { promisify } from 'util'

const exists = promisify(fs.exists)
const writeFile = promisify(fs.writeFile)
const appendFile = promisify(fs.appendFile)
const readFile = promisify(fs.readFile)
const copy = promisify(ncp)

export async function copyToolingFiles(from, to, fileFilterList = ['.gitignore', 'package.json']) {
    return copy(from, to, {
        clobber: false,
        filter: (name) => !fileFilterList.some((str) => name.includes(str))
    })
}

export async function appendStorybookGulpfile(options) {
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

export async function addNvmrc(options) {
    try {
        const filePath = path.resolve(options.targetDirectory, '.nvmrc')
        await writeFile(filePath, process.version)
    } catch (err) {
        console.error('%s Failed to create .nvmrc file', chalk.red.bold('ERROR'))
        console.error(err)
        process.exit(1)
    }
}

export async function setupPackageJson(options) {
    const bunderPackageExists = await exists(options.toolingDirectory + '/package.json')
    if (!bunderPackageExists) {
        console.error(
            '%s Failed to find ' + options.bundler + ' Package.json',
            chalk.red.bold('ERROR')
        )
        process.exit(1)
    }

    const packageObjs = []

    const existingPackageExists = await exists(options.targetDirectory + '/package.json')
    if (existingPackageExists) {
        const currentPackageObj = require(options.targetDirectory + '/package.json')
        packageObjs.push(currentPackageObj)
    }

    const commonPackage = require(options.basePath + '/common/package.json')
    packageObjs.push(commonPackage)

    const bundlerPackage = require(options.toolingDirectory + '/package.json')
    packageObjs.push(bundlerPackage)

    if (options.includeStorybook) {
        const storybookPackage = require(options.basePath + '/storybook/package.json')
        packageObjs.push(storybookPackage)
    }

    const newPackageObj = {}
    packageObjs.forEach((packageObj) => {
        const keys = Object.keys(packageObj)

        keys.forEach((key) => {
            if (!newPackageObj[key]) {
                newPackageObj[key] = {}
            }

            if (typeof packageObj[key] === 'object') {
                newPackageObj[key] = { ...newPackageObj[key], ...packageObj[key] }
            } else {
                newPackageObj[key] = packageObj[key]
            }
        })
    })

    const packageJson = JSON.stringify(newPackageObj, null, 2)

    try {
        const filePath = path.resolve(options.targetDirectory, 'package.json')
        await writeFile(filePath, packageJson)
    } catch (err) {
        console.error('%s Failed to create package.json file', chalk.red.bold('ERROR'))
        console.error(err)
        process.exit(1)
    }
}
