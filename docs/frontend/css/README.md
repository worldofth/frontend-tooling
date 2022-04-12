# CSS

## Philosophy

When writing, be it fiction, non fiction or programming, you need to have a target audience. When it comes to programming is should never be written for the computer, if should always be written with other developers in mind. Be it yourself in one hour to 1 month or other developers, making yours and thier lives easier should always be the prioriety, secondary only to the end user.

This leads us to making many decisions on how we go about writing css:

- readability
- findability
- maintainablity

this has lead us to employing some architectural ideas to make the way we write css more scaleable while also making it easy for any developer to pick it up and understand the project.

## Methodologies

### ITCSS

ITCSS or inverted triangle css is the basis for our folder structure, it's goals are as follows:

- organise specificity from least specific to most specific
- providing top level name spaces for everything to live in
    - this makes it easier to find code

it fits nicely with our other Methodologies like BEM.

Our current structure is

- 00-settings
- 01-design-tokens
- 02-tools
- 04-generic
- 05-layout
- 06-utilties
- 07-components
- 08-helpers

[read more](/itcss.md)

### BEMIT

BEMIT is an extension over the normal BEM (bloc__element--modifier) with the addition of ITCSS name spaces like:

- '.c-' > 07-components
- '.u-' > 05-utilities
- '.h-' > 08-helpers

This allows us to link up the css classes to the folders they live in, making it easier to find.

### BEM

BEM by itself provides us with some simple ways to tackle the challenges of spcificity and encapsulation. Making sure all our selectors are single classes makes it easier to rely of the cascade or smaller changes in spificty for state changes or modification. This allows us to to fall into the hell of long selectors and moving into using !importants everywhere.

There are other methodologies that acheive similar things, like css modules, but this relies of the html being used for the website be tied to the frontend tool. With our lamp stack, we genrally end up with copying out html into our CMSes meaning we need to rely on BEM.

Also we don't strictly follow BEM, as it's a guide on how we write css. As if you have a need for grandchildren (which bem does not allow) but it's about 6 lines of css, then there is no need to refactor this out to a seperate file. "It depends".

### Layout

We try and extract out layout from components, allow us to better manage layouts for the whole site so everything fits together, instead of having to repeat ourselves multiple times with the potential for small differences between them.

### Utility

overall i'm not a fan of making utility clasess first class citizens in frontend, it leans the target audiences of your code more towards the computer then other developers. It has a load of advantages for making smaller bundles of css, though this takes more tooling to achieve, and it allows for easier and quick prototyping. But the developer has to learm what is avaible before they start using it, making it more difficult to read, understand and maintain.

But simple single purpose utility classes are still very useful for small commonly peices of styling, from layout to use of colours. We do sometimes stretch this idea to very small components like buttons.


## Things to avoid

### Too many things in one file

we want to have a single item per file, this makes it easier to find the css while allowing the developer to focus on one thing at a time.

### High Specifity

if you don't know what specifity is go to this MDN article about it [MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/Specificity).
we want to try and flatten out our specificty as much as possible, so we don't need to create lond complicated selectors just so our css is seen. We want to use spcificity as a tool instead of something we fight against, allowing us to easily to state changes, modifications etc.

### Over reliance on utilities or making comples utilties

this means that one component relies on multiple different files, making it harder to make changes in those utlities as it will affect lots of different places.

