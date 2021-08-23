import Sticky from './sticky.vue'

export default {
    title: 'Build/Utilities/Sticky',
    component: Sticky
}

const Template = (args, { argTypes }) => ({
    props: Object.keys(argTypes),
    components: { Sticky },
    template: '<Sticky v-bind="$props" />'
})

export const sticky = Template.bind({})
