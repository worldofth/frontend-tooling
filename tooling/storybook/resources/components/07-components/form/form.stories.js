import Form from './form.vue'

export default {
    title: 'Build/Components/Form',
    component: Form
}

const Template = (args, { argTypes }) => ({
    props: Object.keys(argTypes),
    components: { Form },
    template: `
    <section class="h-background--secondary-50 h-text--neutral-100">
        <div class="l-wrapper">
            <Form v-bind="$props" data-width='8column' />
        </div>
    </section>
    `
})

export const form = Template.bind({})
