import SkipToContentBtn from './skip-to-content-btn.vue'

export default {
    title: 'Build/Utilities/SkipToContentBtn',
    component: SkipToContentBtn
}

const Template = (args, { argTypes }) => ({
    props: Object.keys(argTypes),
    components: { SkipToContentBtn },
    template: '<div><SkipToContentBtn v-bind="$props" /><p>To test, press Tab</p></div>'
})

export const button = Template.bind({})
