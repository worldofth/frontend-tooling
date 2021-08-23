import Headers from './headers.vue'

export default {
    title: 'Build/Tokens/Examples/Headers',
    component: Headers
}

const Template = (args, { argTypes }) => ({
    props: Object.keys(argTypes),
    components: { Headers },
    template: '<Headers v-bind="$props" />'
})

export const headers = Template.bind({})
