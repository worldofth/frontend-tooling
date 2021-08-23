import ButtonWrap from './button-wrap.vue'

export default {
    title: 'Build/Utilities/ButtonWrap',
    component: ButtonWrap
}

const Template = (args, { argTypes }) => ({
    props: Object.keys(argTypes),
    components: { ButtonWrap },
    template:
        '<div style="text-align: center; padding: 50px; background-color: #ccc;"><ButtonWrap v-bind="$props" /></div>'
})

export const buttonWrap = Template.bind({})

export const buttonWrapLink = Template.bind({})
buttonWrapLink.args = {
    btn2IsLink: true
}
