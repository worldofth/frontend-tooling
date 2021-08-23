import Links from './links.vue'

export default {
    title: 'Build/Elements/Links',
    component: Links,
    argTypes: {
        message: {
            name: 'Message'
        }
    }
}

const Template = (args, { argTypes }) => ({
    props: Object.keys(argTypes),
    components: { Links },
    template: '<Links v-bind="$props" />'
})

export const links = Template.bind({})
