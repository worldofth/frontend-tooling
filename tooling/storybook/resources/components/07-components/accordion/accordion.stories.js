import AccordionList from './accordion.vue'
import { defaultState } from './accordion.state'

export default {
    title: 'Build/Components/Accordion',
    component: AccordionList,
    argTypes: {
        title: {
            name: 'Title',
            type: 'string'
        },
        content: {
            name: 'Content',
            type: 'string'
        },
        items: {
            control: {
                type: null
            }
        },
        independantItems: {
            control: {
                type: null
            }
        }
    },
    args: defaultState
}

const Template = (args, { argTypes }) => ({
    props: Object.keys(argTypes),
    components: { AccordionList },
    template: '<AccordionList v-bind="$props" />'
})

export const List = Template.bind({})
List.args = {
    independantItems: false
}

export const List2 = Template.bind({})
List2.args = {
    independantItems: true
}
