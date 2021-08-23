import Video from './video.vue'

export default {
    title: 'Build/Utilities/Video',
    component: Video
}

const Template = (args, { argTypes }) => ({
    props: Object.keys(argTypes),
    components: { Video },
    template: '<div class="l-wrapper"><Video v-bind="$props" /></div>'
})

export const video = Template.bind({})
