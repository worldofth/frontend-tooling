import ModalTest from './modal.vue'

export default {
    title: 'Build/Components/Modal',
    component: ModalTest
}

const Template = (args, { argTypes }) => ({
    props: Object.keys(argTypes),
    components: { ModalTest },
    template: '<ModalTest v-bind="$props" />'
})

export const modal = Template.bind({})
