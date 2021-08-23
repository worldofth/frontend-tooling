import Easings from './easing.vue'

export default {
    title: 'Build/Tokens/Examples/Easings',
    component: Easings
}

const Template = (args, { argTypes }) => ({
    props: Object.keys(argTypes),
    components: { Easings },
    template: '<Easings v-bind="$props" />'
})

export const easings = Template.bind({})
