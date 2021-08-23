<template>
    <component :is="component" v-bind="$props" />
</template>

<script>
import Atag from './button-a-tag.vue'
import BtnTag from './button-btn-tag.vue'

export default {
    name: 'Button',
    components: {
        Atag,
        BtnTag
    },
    props: {
        url: {
            type: String
        },
        jsClass: {
            type: String
        },
        colour: {
            type: String
        },
        label: {
            type: String,
            default: 'Button Text'
        },
        accessibleLabel: {
            type: String
        },
        isIconBtn: {
            type: Boolean,
            default: false
        },
        isToggleBtn: {
            type: Boolean,
            default: false
        },
        isTextIconBtn: {
            type: Boolean,
            default: false
        },
        icon: {
            type: String,
            default: 'arrow-right'
        },
        hideShadow: {
            type: Boolean,
            default: false
        },
        isBtnTag: {
            type: Boolean,
            default: false
        },
        isSmall: {
            type: Boolean,
            default: false
        }
    },
    computed: {
        component: function () {
            return this.isBtnTag ? 'BtnTag' : 'Atag'
        }
    }
}
</script>
