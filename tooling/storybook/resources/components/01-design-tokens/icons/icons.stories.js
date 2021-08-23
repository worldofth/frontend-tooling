import Icons from './icons.vue'

export default {
    title: 'Build/Tokens/Examples/Icons',
    component: Icons
}

const Template = (args, { argTypes }) => ({
    props: Object.keys(argTypes),
    components: { Icons },
    template: '<Icons v-bind="$props" />'
})

export const icons = Template.bind({})
