import NumList from './numbered-list.vue'

export default {
    title: 'Build/Elements/Numbered List',
    component: NumList
}

const Template = (args, { argTypes }) => ({
    props: Object.keys(argTypes),
    components: { NumList },
    template: '<NumList v-bind="$props" />'
})

export const NumberedList = Template.bind({})
