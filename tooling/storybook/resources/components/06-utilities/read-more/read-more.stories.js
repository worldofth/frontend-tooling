import ReadMore from './read-more.vue'

export default {
    title: 'Build/Utilities/Read More',
    component: ReadMore
}

const Template = (args, { argTypes }) => ({
    props: Object.keys(argTypes),
    components: { ReadMore },
    template: '<ReadMore v-bind="$props" />'
})

export const readMore = Template.bind({})
