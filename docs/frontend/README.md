# Frontend

 [CSS Docs](css/README.md)

## Overview

This is an overview of the structure of the frontend, this will be seperated by css, js and components. Components are how we combine our scss, js and html, we will also touch on html through the css and js sections. This is based on frontend for a standard LAMP stack website.

## CSS

 - ITCSS (inverted triangle css, folder structure)
 - BEMIT (Block Element Modifier with ITCSS name spaces)
 - Utitlity classes

 this might change based on stack, as BEM is used for encapulation, but css modules are a better form of encuplation if we are able to use it for example.

 [CSS Docs](css/README.md)

 ## JS

 - lean of file based modules
 - vanilla js
 - use js- namespaced classes to hook into the html
 - use data attributes for state changes, sometimes use classes

we try and not lean on too many third party libraries/frameworks to reduce down the overall weight of javascript. This will change bases on stack we use.


## Components

- use storybookjs and vuejs as the basis for creating the html and combining the css and js
- if we are using LAMP, the html is then copied into the CMS
- try and locate the html, css and js close to each other
- try and follow the ITCSS structure for the components

as we store our css, js and html next to each other you should be able to find all relevant file based off the css class name. The BEMIT namespace should point you to the top level folder, and the block should point you to the component. Example: .c-nav - 07-components > nav, where the '.c-' stands for component. Another example of a namespace is '.l-' for '05-layout' folder.
