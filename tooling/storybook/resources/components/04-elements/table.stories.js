import Table from './table.vue'

export default {
    title: 'Build/Elements/Table',
    component: Table
}

const Template = (args, { argTypes }) => ({
    props: Object.keys(argTypes),
    components: { Table },
    template: '<Table v-bind="$props" />'
})

export const table = Template.bind({})
