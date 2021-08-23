import FormGroup from './form-group.vue'

export default {
    title: 'Build/Components/Form/Groups',
    component: FormGroup,
    argTypes: {
        type: {
            control: {
                type: 'select',
                options: ['text', 'number', 'tel', 'search', 'email', 'textarea', 'select', 'date']
            }
        },
        inputAttributes: {
            control: {
                type: null
            }
        }
    }
}

const Template = (args, { argTypes }) => ({
    props: Object.keys(argTypes),
    components: { FormGroup },
    template:
        '<div class="l-wrapper h-background--secondary-50 h-text--neutral-100"><div class="c-form c-form__container" style="padding: 50px;"><FormGroup v-bind="$props" /></div></div>'
})

export const textInput = Template.bind({})
