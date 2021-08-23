import Colours from './colours.vue'

export default {
    title: 'Build/Tokens/Examples/Colours',
    component: Colours
}

const Template = (args, { argTypes }) => ({
    props: Object.keys(argTypes),
    components: { Colours },
    template: '<Colours v-bind="$props" />'
})

export const colours = Template.bind({})
