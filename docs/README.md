# Basic Usage

setup the frontend tooling of your project with:

```
npx github:the-escape/create-atlas
```

When called you will be presented with an interactive cli asking you what options you want.

Alternativly you can pass parameters instead

```bash
npx github:the-escape/create-atlas --bundle esbuild
```

## Options

You can either pass the options as paramters in the cli or select them through the interactive cli

| options | short | description |
| ---- | ----- | ----- |
| --help | -h | brings up the help screen with the various options avaible |
| --install | -i | Installs dependancies (npm i) |
| --bundler bunder_name | -b bunder_name | choice of bundler, currently esbuild and webpack |
| --storybook | -s | Add storybook build |
| --frontend | -f | add [frontend submodule](https://github.com/the-escape/frontend) |
| --serviceworker | -S | add service worker |

### Install

> --install | -i [Default: false]


By default this is not run, and it's not avaible in the interactive cli.

When installing a package.json file is merged together from the options provided, if install is specified it will then to a npm install.

### Bundler

> --bundler bundler_name | -b bundler_name

Bundler is required

| Bundler | description |
| ---- | ---- |
| EsBuild | Will build the js using the EsBuild tool built in Go, it outputs javascript modules for code splitting. So can't be used for IE, but it the fastest build tool so far |
| Webpack | Basic webpack setup, a bit slower but will support code splitting for older browsers |

### Storybook

> --storybook | -s

This will add Storybook build tools for the project.

This includes gulp functions, storybook setting and dependacies.

### Frontend

> --frontend | -f

This option will add a git submodule to the folder "./resources/" based on the repo [https://github.com/the-escape/frontend](https://github.com/the-escape/frontend)

### Service Worker

> --serviceworker | -S

This option will add the build tools for a service worker, the service worker itself can be found in the frontend submodule.
It will set the version of the service worker based on the hash of both the main.js and the main.css file, while also adding in the pre_cache file list.
This build is done using the npm post script hook of build, making sure that after a build is done the service worker is up to date.
