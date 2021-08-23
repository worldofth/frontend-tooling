import Layout from './layout.vue'

export default {
    title: 'Build/Layout/examples',
    component: Layout,
    argTypes: {
        wrapperSpace: {
            name: 'Wrapper spacing multiplier',
            control: {
                type: 'number',
                min: 0
            }
        },
        repeat: {
            name: 'Repeat layout',
            control: {
                type: 'number',
                min: 0
            }
        },
        layout: {
            name: 'Layout class',
            control: {
                type: 'select',
                options: [
                    '',
                    'l-halves',
                    'l-halves-left-bleed',
                    'l-halves-right-bleed',
                    'l-thirds',
                    'l-two-thirds',
                    'l-third-two-thirds',
                    'l-third-two-thirds-right-bleed',
                    'l-two-thirds-left-bleed',
                    'l-quarters',
                    'l-3-quarters',
                    'l-quarter-3-quarters'
                ]
            }
        },
        layoutWidth: {
            name: 'Layout Width modifier',
            control: {
                type: 'select',
                options: ['', 'full-bleed', 'full-page', 'cover']
            }
        },
        layoutSpace: {
            name: 'Layout spacing multiplier',
            control: {
                type: 'number',
                min: 0
            }
        },
        layoutItems: {
            name: 'Layout item examples',
            control: {
                type: 'number',
                min: 0
            }
        }
    }
}

const Template = (args, { argTypes }) => ({
    props: Object.keys(argTypes),
    components: { Layout },
    template: '<Layout v-bind="$props" />'
})

export const oneColumn = Template.bind({})
oneColumn.args = {
    wrapperSpace: 4,
    repeat: 2,
    layout: '',
    layoutSpace: 0,
    layoutItems: 1
}

export const oneColumnFullBleed = Template.bind({})
oneColumnFullBleed.args = {
    wrapperSpace: 4,
    repeat: 2,
    layoutWidth: 'full-bleed',
    layoutSpace: 0,
    layoutItems: 1
}

export const oneColumnFullPage = Template.bind({})
oneColumnFullPage.args = {
    wrapperSpace: 4,
    repeat: 2,
    layoutWidth: 'full-page',
    layoutSpace: 0,
    layoutItems: 1
}

export const oneColumnCover = Template.bind({})
oneColumnCover.args = {
    wrapperSpace: 4,
    repeat: 2,
    layoutWidth: 'cover',
    layoutSpace: 0,
    layoutItems: 1
}

export const halves = Template.bind({})
halves.args = {
    wrapperSpace: 4,
    repeat: 2,
    layout: 'l-halves',
    layoutSpace: 4,
    layoutItems: 4
}

export const halfFullBleedLeft = Template.bind({})
halfFullBleedLeft.args = {
    wrapperSpace: 4,
    repeat: 2,
    layout: 'l-halves-left-bleed',
    layoutSpace: 4,
    layoutItems: 2
}

export const halfFullBleedRight = Template.bind({})
halfFullBleedRight.args = {
    wrapperSpace: 4,
    repeat: 2,
    layout: 'l-halves-right-bleed',
    layoutSpace: 4,
    layoutItems: 2
}

export const thirds = Template.bind({})
thirds.args = {
    wrapperSpace: 4,
    repeat: 2,
    layout: 'l-thirds',
    layoutSpace: 4,
    layoutItems: 6
}

export const twoThirds = Template.bind({})
twoThirds.args = {
    wrapperSpace: 4,
    repeat: 2,
    layout: 'l-two-thirds',
    layoutSpace: 4,
    layoutItems: 4
}

export const oneThirdTwoThirds = Template.bind({})
oneThirdTwoThirds.args = {
    wrapperSpace: 4,
    repeat: 2,
    layout: 'l-third-two-thirds',
    layoutSpace: 4,
    layoutItems: 4
}

export const twoThirdsLeftBleed = Template.bind({})
twoThirdsLeftBleed.args = {
    wrapperSpace: 4,
    repeat: 2,
    layout: 'l-two-thirds-left-bleed',
    layoutSpace: 4,
    layoutItems: 4
}

export const oneThirdTwoThirdsRightBleed = Template.bind({})
oneThirdTwoThirdsRightBleed.args = {
    wrapperSpace: 4,
    repeat: 2,
    layout: 'l-third-two-thirds-right-bleed',
    layoutSpace: 4,
    layoutItems: 4
}

export const quarters = Template.bind({})
quarters.args = {
    wrapperSpace: 4,
    repeat: 2,
    layout: 'l-quarters',
    layoutSpace: 4,
    layoutItems: 8
}

export const threeQuarters = Template.bind({})
threeQuarters.args = {
    wrapperSpace: 4,
    repeat: 2,
    layout: 'l-3-quarters',
    layoutSpace: 4,
    layoutItems: 4
}

export const QuarterThreeQuarters = Template.bind({})
QuarterThreeQuarters.args = {
    wrapperSpace: 4,
    repeat: 2,
    layout: 'l-quarter-3-quarters',
    layoutSpace: 4,
    layoutItems: 4
}
