import Timings from './timings.vue'

export default {
    title: 'Build/Tokens/Examples/Timings',
    component: Timings
}

const Template = (args, { argTypes }) => ({
    props: Object.keys(argTypes),
    components: { Timings },
    template: '<Timings v-bind="$props" />'
})

export const timings = Template.bind({})
