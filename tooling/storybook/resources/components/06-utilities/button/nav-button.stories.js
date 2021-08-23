import NavButton from './nav-button.vue'

export default {
    title: 'Build/Utilities/Nav Button',
    component: NavButton
}

const Template = (args, { argTypes }) => ({
    props: Object.keys(argTypes),
    components: { NavButton },
    template:
        '<div style="text-align: center; padding: 50px; background-color: #ccc;"><NavButton v-bind="$props" /></div>'
})

export const navButton = Template.bind({})
