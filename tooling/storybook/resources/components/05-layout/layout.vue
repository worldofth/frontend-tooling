<template>
    <section class="sg-layout">
        <div class="l-wrapper" :style="'--block-space-multi:' + wrapperSpace">
            <div
                class="sg-layout__item"
                :class="layout"
                :style="'--block-space-multi:' + layoutSpace"
                :data-width="layoutWidth"
                v-for="index in repeat"
                :key="index"
            >
                <div class="sg-layout__sub-item" v-for="n in layoutItems" :key="n">
                    {{ n }}
                </div>
            </div>
        </div>
    </section>
</template>

<script>
export default {
    name: 'Layout',
    props: {
        wrapperSpace: {
            type: Number,
            default: 4
        },
        repeat: {
            type: Number,
            default: 2
        },
        layout: {
            type: String,
            default: ''
        },
        layoutWidth: {
            type: String,
            default: ''
        },
        layoutSpace: {
            type: Number,
            default: 0
        },
        layoutItems: {
            type: Number,
            default: 1
        }
    }
}
</script>

<style lang="scss">
@import '../01-design-tokens/colour/_colour.scss';
@import '../02-tools/_design-token.scss';

.sb-show-main.sb-main-padded {
    padding-left: 0;
    padding-right: 0;
}

.sg-layout {
    &__item {
        background-color: get-color('primary', 50);
        color: get-color('neutral', 100);
    }

    &__sub-item {
        background-color: get-color('secondary', 50);
        color: get-color('neutral', 100);
        height: 100px;
        padding: 20px;
        width: 100%;
        font-weight: 700;
    }
}
</style>
