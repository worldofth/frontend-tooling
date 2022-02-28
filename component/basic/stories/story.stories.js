import %{camel}name% from '../view.vue'

export default {
    title: 'Build/Components/%{cap}name%',
    component: %{camel}name%
}

const Template = (args, {argTypes}) => ({
    props: Object.keys(argTypes),
    components: { %{camel}name% },
    template: '<%{camel}name% v-bind="$props" />'
})

export const %{lcamel}name% = Template.bind({})
