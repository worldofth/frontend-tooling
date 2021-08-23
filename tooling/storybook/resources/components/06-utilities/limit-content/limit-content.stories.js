import LimitContent from './content-limit.vue'

export default {
    title: 'Build/Utilities/LimitContent',
    component: LimitContent
}

const Template = (args, { argTypes }) => ({
    props: Object.keys(argTypes),
    components: { LimitContent },
    template: '<LimitContent v-bind="$props" />'
})

export const limitContent = Template.bind({})
