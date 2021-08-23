import { SkipToContentBtn } from './index'

export default {
    title: 'Output/Blocks/Skip To Content Btn',
    component: SkipToContentBtn.view
}

const Template = (args, { argTypes }) => ({
    props: Object.keys(argTypes),
    components: { SkipToContentBtn: SkipToContentBtn.view },
    template: '<SkipToContentBtn v-bind="$props" />'
})

export const skipToContentBtn = Template.bind({})
skipToContentBtn.args = skipToContentBtn.state
