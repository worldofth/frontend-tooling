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
| --bundler bunder_name | -b bunder_name | choice of javascript bundler, currently esbuild and webpack |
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

---
# Tooling

The tooling has some basic functionality which is the same across javascript bundler choice.

## Basic scripts

> npm run build

| Script | Description |
| ---- | ---- |
| build | builds the assets, css and runs the bundler you chose to compile the javascript |
| watch | watches the files for changes and runs the relavant build |

There is also a setting file called

> build-options.example.js

you copy this the create a build-options.js file to be able to set if production is on or not. This will minify the assets or leave them verbose.

### Build Process

#### Assets

The assets run in a svgstore operation which creates a svgicons.svg file in the assets/images/ folder.

Copy assets is then run this does the following

1. copies fonts to the destination
2. copies images to the destination
3. copies any single javascript files listed in the vendor single files specified in the config putting them into the vendor folder
4. combines all files in the combined Libs list and creates a libs.js file putting it into the vendor folder

#### CSS

based on the build-options.js or the config in the gulp file the css is run through scss or production scss. The main difference being is being minified by the csso library.

The process is:

1. grab the main.scss file
2. compile the scss into css using dart sass
3. run it through a series of postcss plugins
    - **autoprefixer**
    - **easingGradients** for nice gradients
    - **csso** for minification is production is set to true
4. revision files, adding a hash to the file name
5. create the manifest file to map file to hashed file name
6. add files to destination

#### JS

This differs based on the bundler choice
Each of the configs for the bundler can be found in ./gulp/[bundler_name].js

The basic steps

1. grabs the index.js file
2. compiles it using the bundler
3. splits the code based on the dynamic imports
4. hashes files and creates a manifest file
5. adds files to destination

### Service worker

This adds a npm post script hook to build, so the service worker is updated after the main build is run.
The Service worker is located in the resources/service-worker/ folder, an example can be seen in the frontend repo [https://github.com/the-escape/frontend](https://github.com/the-escape/frontend)

the steps are:

1. grab the js and css manifest files created by the build process
2. grab the service worker files
3. replace %%version%% with the hashes found in the js and css file names
4. replace %%cacheFiles%% with a list of the js and css hashed file names and relative paths
5. put the service worker in the public folder

### Storybook

This adds the storybook app to the build tools for developing websites in a component based way.

4 new npm scripts are added by this.

> npm run serv

| script | description |
| ---- | ----- |
| serv | this runs a watch on the svgs to run svgstore as and when is needed and boots up storybook based on the setting in the storybook script |
| storybook | this boots up the storybook app using the settings of ./resources/assets/ for static assets and puts it on port 3000
| prebuild-storybook | creates the svgs for storybook before storybook runs it's static build |
| build-storybook | creates a static build of storybook in the public/design folder |

for more documentation on how to use storybook look at the storybook [docs website](https://storybook.js.org/docs/react/get-started/introduction)

There will be an effort to document/change the way use storybook going forward.
