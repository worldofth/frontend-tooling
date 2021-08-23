<template>
    <div class="u-btn__btn-wrap">
        <Button
            :url="btn1Url"
            :jsClass="btn1JsClass"
            :colour="btn1Colour"
            :label="btn1Label"
            :accessibleLabel="btn1AccessibleLabel"
            :isIconBtn="btn1IsIconBtn"
            :isTextIconBtn="btn1IsTextIconBtn"
            :icon="btn1Icon"
        />
        <Button
            v-if="!btn2IsLink && hasBtn2"
            :url="btn2Url"
            :jsClass="btn2JsClass"
            :colour="btn2Colour"
            :label="btn2Label"
            :accessibleLabel="btn2AccessibleLabel"
            :isIconBtn="btn2IsIconBtn"
            :isTextIconBtn="btn2IsTextIconBtn"
            :icon="btn2Icon"
        />
        <a v-if="btn2IsLink" :href="linkUrl">{{ linkLabel }}</a>
    </div>
</template>

<script>
import Button from './button.vue'

export default {
    name: 'button wrap',
    components: {
        Button
    },
    props: {
        btn2IsLink: {
            type: Boolean,
            default: false
        },
        linkUrl: {
            type: String,
            default: '#'
        },
        linkLabel: {
            type: String,
            default: 'Link'
        },
        btn1Url: {
            type: String,
            default: ''
        },
        btn1JsClass: {
            type: String,
            default: ''
        },
        btn1Colour: {
            type: String,
            default: ''
        },
        btn1Label: {
            type: String,
            default: 'Button Text'
        },
        btn1AccessibleLabel: {
            type: String,
            default: ''
        },
        btn1IsIconBtn: {
            type: Boolean,
            default: false
        },
        btn1IsTextIconBtn: {
            type: Boolean,
            default: false
        },
        btn1Icon: {
            type: String,
            default: 'arrow-right'
        },
        hasBtn2: {
            type: Boolean,
            default: false
        },
        btn2Url: {
            type: String,
            default: ''
        },
        Btn2JsClass: {
            type: String,
            default: ''
        },
        btn2Colour: {
            type: String,
            default: ''
        },
        btn2Label: {
            type: String,
            default: 'Button Text'
        },
        btn2AccessibleLabel: {
            type: String,
            default: ''
        },
        btn2IsIconBtn: {
            type: Boolean,
            default: false
        },
        btn2IsTextIconBtn: {
            type: Boolean,
            default: false
        },
        btn2Icon: {
            type: String,
            default: 'arrow-right'
        }
    }
}
</script>
