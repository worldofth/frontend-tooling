import Media from './media.vue'

export default {
    title: 'Build/Utilities/Media',
    component: Media,
    argTypes: {
        size: {
            control: {
                type: 'select',
                options: ['16/9', '1024/768']
            }
        },
        type: {
            control: {
                type: 'select',
                options: ['', 'contain']
            }
        }
    }
}

const Template = (args, { argTypes }) => ({
    props: Object.keys(argTypes),
    components: { Media },
    template: '<div class="l-wrapper"><Media v-bind="$props" /></div>'
})

export const media = Template.bind({})

export const media1024 = Template.bind({})
media1024.args = {
    size: '1024/768',
    image: 'tmp-slider.jpg'
}

export const media1024Contain = Template.bind({})
media1024Contain.args = {
    size: '1024/768',
    type: 'contain'
}
