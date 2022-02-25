import chalk from 'chalk'
import fs from 'fs'
import ncp from 'ncp'
import path from 'path'
import { promisify } from 'util'

const exists = promisify(fs.exists)
const writeFile = promisify(fs.writeFile)
const copy = promisify(ncp)

export async function copyToolingFiles(from, to, fileFilterList = ['.gitignore', 'package.json']) {
    return copy(from, to, {
        clobber: false,
        filter: (name) => !fileFilterList.some((str) => name.includes(str))
    })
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

export async function setupPackageJson(options, paths) {
    const packageObjs = []

    paths = paths.filter((path) => path !== '')
    for (let i = 0; i < paths.length; i++) {
        if (await exists(paths[i])) {
            packageObjs.push(require(paths[i]))
        } else {
            console.warn('unable to find the package json at:', paths[i])
        }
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
