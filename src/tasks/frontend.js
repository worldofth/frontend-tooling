import execa from 'execa'

export function frontendTasks(options) {
    return [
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
            enabled: () => options.frontend
        }
    ]
}

export function frontendPackageJson(options) {
    if (!options.frontend) {
        return ''
    }

    return options.targetDirectory + '/resources/package.json'
}
