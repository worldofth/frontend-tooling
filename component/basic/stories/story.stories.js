import %{camel}name% from '../view.vue'

export default {
    title: 'Build/Components/%{cap}name%',
    component: %{camel}name%
}

const Template = (args) => ({
    components: { %{camel}name% },
    setup() {
        return { args }
    },
    template: '<%{camel}name% v-bind="$props" />'
})

export const %{lcamel}name% = Template.bind({})
