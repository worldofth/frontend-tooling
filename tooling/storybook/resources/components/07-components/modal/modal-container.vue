<template>
    <div class="c-modal__container js-modal-container">
        <script class="js-modal-template" type="text/template">
            <div role="dialog" aria-labelledby="{id}-header" class="c-modal" data-modal-item-id="{id}">
                <header class="c-modal__header l-two-thirds h-text--neutral-100 h-text--primary-50">
                    <h3 class="u-logo-title">{title}</h3>
                    <figure class="c-modal__header-image">
                        <div class="c-modal__header-image-wrap">
                            {image}
                        </div>
                    </figure>
                </header>
                <div class="c-modal__content">
                    <h4 id="{id}-header">{header}</h4>
                    {content}
                    <div class="u-btn__btn-wrap">
                        <button class="u-btn js-modal-close" aria-label="{btnlabel}, close modal">
                            <span>{btnlabel}</span>
                            <div class="u-btn__background"></div>
                            <div class="u-btn__icon" aria-hidden="true" focusable="false">
                                <div class="u-btn__icon-wrap">
                                    <svg>
                                        <use xlink:href="images/svgicons.svg#arrow-right"></use>
                                    </svg>
                                </div>
                            </div>
                        </button>
                        {link}
                    </div>
                </div>
            </div>
        </script>
    </div>
</template>

<script>
import { LogoTitle } from '../../06-utilities/vue-index'

export default {
    name: 'modal-container',
    components: {
        LogoTitle
    }
}
</script>
