<template>
    <div>
        <h2>first slider</h2>

        <section
            class="c-slider js-slider"
            aria-labelledby="sliderHeader"
            data-dots="true"
            data-arrows="true"
            data-autoplay="true"
        >
            <a href="#endSlider" id="startSlider" class="c-slider__skip-btn"
                >Start of slider, skip slider</a
            >
            <h2 id="sliderHeader" class="u-visually-hidden">Accessible Slider title</h2>
            <div class="c-slider__viewport">
                <ul class="c-slider__track" data-unstyled>
                    <li class="c-slider__slide h-background--primary-50">
                        <div>Slide 1</div>
                        <img src="images/tmp-client-barclaycard.png" alt="" />
                    </li>
                    <li class="c-slider__slide h-background--secondary-50 h-text--neutral-100">
                        <div>Slide 2</div>
                        <img src="images/tmp-client-bupa.png" alt="" />
                    </li>
                    <li class="c-slider__slide h-background--primary-50">
                        <div>Slide 3</div>
                        <img src="images/tmp-client-goldsmiths.png" alt="" />
                    </li>
                    <li class="c-slider__slide h-background--secondary-50 h-text--neutral-100">
                        <div>Slide 4</div>
                        <img src="images/tmp-client-pong.png" alt="" />
                    </li>
                </ul>

                <div class="c-slider__controls">
                    <button class="c-slider__arrow" data-arrow="prev" hidden>
                        <span class="u-visually-hidden">previous slide</span>
                        <svg aria-hidden="true" focusable="false">
                            <use xlink:href="images/svgicons.svg#left"></use>
                        </svg>
                    </button>
                    <div class="c-slider__dots" hidden></div>
                    <button class="c-slider__arrow" data-arrow="next" hidden>
                        <span class="u-visually-hidden">next slide</span>
                        <svg aria-hidden="true" focusable="false">
                            <use xlink:href="images/svgicons.svg#right"></use>
                        </svg>
                    </button>
                </div>
            </div>
            <a href="#startSlider" id="endSlider" class="c-slider__skip-btn"
                >End of slider, skip slider</a
            >
        </section>
    </div>
</template>

<script>
import { SliderInit } from './sliderInit'
import 'wicg-inert'

let triggered = false

export default {
    name: 'slider',
    mounted() {
        this.$nextTick(() => {
            if (!triggered) {
                SliderInit()
                triggered = true
            }
        })
    },
    unmounted() {
        triggered = false
    }
}
</script>
