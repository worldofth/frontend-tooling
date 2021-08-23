import List from './list.vue'

export default {
    title: 'Build/Elements/Lists',
    component: List
}

const Template = (args, { argTypes }) => ({
    props: Object.keys(argTypes),
    components: { List },
    template: '<List v-bind="$props" />'
})

export const lists = Template.bind({})
