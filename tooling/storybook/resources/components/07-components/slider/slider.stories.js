import Slider from './slider.vue'

export default {
    title: 'Build/Components/Slider',
    component: Slider
}

const Template = (args, { argTypes }) => ({
    props: Object.keys(argTypes),
    components: { Slider },
    template: '<Slider v-bind="$props" />'
})

export const slider = Template.bind({})
