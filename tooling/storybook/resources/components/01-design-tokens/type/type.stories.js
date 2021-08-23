import Type from './type.vue'

export default {
    title: 'Build/Tokens/Examples/Type',
    component: Type
}

const Template = (args, { argTypes }) => ({
    props: Object.keys(argTypes),
    components: { Type },
    template: '<Type v-bind="$props" />'
})

export const type = Template.bind({})
