<template>
    <section class="c-accordion-list">
        <div class="l-wrapper">
            <div class="c-accordion-list__content" data-width="8column" data-align="left">
                <h2>{{ title }}</h2>
                <p>{{ content }}</p>
            </div>

            <div
                class="c-accordion-list__items js-accordion-list"
                :data-independant-items="independantItems"
                data-width="10column"
                data-align="left"
            >
                <section
                    class="c-accordion js-accordion"
                    v-for="(accordion, index) in items"
                    :key="index"
                >
                    <button class="c-accordion__title js-accordion-btn" aria-expanded="false">
                        <div class="c-accordion__title-wrap">
                            <span>{{ accordion.title }}</span>
                            <div class="c-accordion__icon" aria-hidden="true" focusable="false">
                                <svg>
                                    <use xlink:href="images/svgicons.svg#arrow-down-small"></use>
                                </svg>
                            </div>
                        </div>
                    </button>
                    <div class="c-accordion__container js-accordion-container">
                        <div class="c-accordion__content">
                            <FileDownload />
                        </div>
                    </div>
                </section>
            </div>

            <div class="c-accordion-list__content" data-width="8column" data-align="left">
                <h2>{{ title }}</h2>
                <p>{{ content }}</p>
            </div>
        </div>
    </section>
</template>

<script>
import { AccordionsInit } from './index'
import FileDownload from '../file-download/file-download.vue'

let triggered = false

export default {
    name: 'accordion',
    components: {
        FileDownload
    },
    mounted() {
        this.$nextTick(() => {
            if (!triggered) {
                AccordionsInit()
                triggered = true
            }
        })
    },
    unmounted() {
        triggered = false
    },
    props: {
        title: {
            type: String,
            required: false
        },
        content: {
            type: String,
            required: false
        },
        items: {
            type: Array
        },
        independantItems: {
            type: Boolean
        }
    }
}
</script>
