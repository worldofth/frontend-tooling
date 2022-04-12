import path from 'path'
import ncp from 'ncp'
// import replaceStream from 'replaceStream'
import { promisify } from 'util'
import fs from 'fs'

const copy = promisify(ncp)
const mkdir = promisify(fs.mkdir)
const rename = promisify(fs.rename)

export async function Component({ name }) {
    const targetDirectory = path.resolve(process.cwd(), 'resources/components/07-components')

    const currentFileUrl = import.meta.url
    const basePath = path.resolve(new URL(currentFileUrl).pathname, '../../component/basic')

    name = name.replace('-', ' ')

    const replaceMap = {
        cap: name.replace(/^\w/, (c) => c.toUpperCase()),
        slug: name.toLowerCase().replace(/\s/, '-'),
        camel: camelize(name).replace(/^\w/, (c) => c.toUpperCase()),
        lcamel: camelize(name)
    }

    const newFolder = path.resolve(targetDirectory, replaceMap.slug)

    await mkdir(newFolder)
    // await copy(basePath, newFolder, {
    //     clobber: true,
    //     transform: (read, write) => {
    //         read.pipe(replaceStream('%{slug}name%', replaceMap.slug))
    //             .pipe(replaceStream('%{cap}name%', replaceMap.cap))
    //             .pipe(replaceStream('%{camel}name%', replaceMap.camel))
    //             .pipe(replaceStream('%{lcamel}name%', replaceMap.lcamel))
    //             .pipe(write)
    //     }
    // })
    await rename(
        newFolder + '/stories/story.stories.js',
        newFolder + `/stories/${replaceMap.slug}.stories.js`
    )
}

function camelize(str) {
    return str
        .replace(/(?:^\w|[A-Z]|\b\w)/g, function (word, index) {
            return index === 0 ? word.toLowerCase() : word.toUpperCase()
        })
        .replace(/\s+/g, '')
}
