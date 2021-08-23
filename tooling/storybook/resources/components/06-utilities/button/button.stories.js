import Button from './button.vue'

export default {
    title: 'Build/Utilities/Button',
    component: Button,
    argTypes: {
        colour: {
            control: {
                type: 'select',
                options: ['', 'white']
            }
        },
        icon: {
            control: {
                type: 'select',
                options: ['arrow-right', 'down-arrow', 'arrow-down-small', 'search', 'plus']
            }
        }
    }
}

const Template = (args, { argTypes }) => ({
    props: Object.keys(argTypes),
    components: { Button },
    template:
        '<div style="text-align: center; padding: 50px; background-color: #ccc;"><Button v-bind="$props" /></div>'
})

export const button = Template.bind({})

export const buttonNoIcon = Template.bind({})
buttonNoIcon.args = {
    icon: ''
}

export const buttonBtnTag = Template.bind({})
buttonBtnTag.args = {
    isBtnTag: true,
    jsClass: 'js-test',
    url: ''
}

export const buttonNoShadow = Template.bind({})
buttonNoShadow.args = {
    hideShadow: true
}

export const whiteButton = Template.bind({})
whiteButton.args = {
    colour: 'white'
}

export const iconButton = Template.bind({})
iconButton.args = {
    isIconBtn: true,
    icon: 'search'
}

export const textIconButton = Template.bind({})
textIconButton.args = {
    isTextIconBtn: true,
    icon: 'down-arrow'
}

export const toggleButton = Template.bind({})
toggleButton.args = {
    isToggleBtn: true,
    isBtnTag: true,
    icon: 'arrow-down-small'
}
