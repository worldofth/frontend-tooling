<template>
    <a
        :href="url"
        class="u-btn"
        :class="{
            'u-btn--icon-btn': isIconBtn,
            'u-btn--text-icon-btn': isTextIconBtn,
            'u-btn--toggle': isToggleBtn,
            'u-btn--no-icon': !icon,
            [jsClass]: jsClass
        }"
        :data-color="colour"
        :data-shadow="shadow"
        :data-size="size"
        :aria-label="!isIconBtn && accessibleLabel"
    >
        <span :class="{ 'u-visually-hidden': isIconBtn }">{{
            (isIconBtn && accessibleLabel) || label
        }}</span>
        <div class="u-btn__background"></div>
        <div class="u-btn__icon" aria-hidden="true" focusable="false" v-if="icon">
            <div class="u-btn__icon-wrap">
                <svg>
                    <use :xlink:href="'images/svgicons.svg#' + icon"></use>
                </svg>
            </div>
        </div>
    </a>
</template>

<script>
export default {
    name: 'Button',
    props: {
        url: {
            type: String,
            default: '#'
        },
        colour: {
            type: String,
            default: ''
        },
        jsClass: {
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
        isSmall: {
            type: Boolean,
            default: false
        }
    },
    computed: {
        shadow: function () {
            return this.hideShadow ? 'hide' : ''
        },
        size: function () {
            return this.isSmall ? 'small' : ''
        }
    }
}
</script>
