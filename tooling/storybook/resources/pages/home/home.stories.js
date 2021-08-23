import Home from './Home.vue'

export default {
    title: 'Output/Pages/Home',
    components: Home
}

const Template = (args, { argTypes }) => ({
    props: Object.keys(argTypes),
    components: { Home },
    template: '<Home v-bind="$props" />'
})

export const home = Template.bind({})
