<template>
    <div class="c-form__group c-form__group--terms l-5-7" v-bind="errorGroupAttribute">
        <div class="c-form__label">
            <label :for="name" v-bind="errorLabelAttributes">{{ label }}</label>
            <p v-if="help">{{ help }}</p>
        </div>
        <div class="c-form__input">
            <p>
                We want you to know how our service works and why we need your registration details.
                Please read our <a href="#">Privacy policy</a> and then tick below that you agree
                with it.
            </p>
            <div class="c-form__vertical-list">
                <div class="c-checkbox">
                    <input
                        type="checkbox"
                        :id="name + '_yes'"
                        :name="name"
                        value="1"
                        v-bind="errorInputAttributes"
                    />
                    <label :for="name + '_yes'">
                        <svg>
                            <use xlink:href="images/svgicons.svg#checkbox"></use>
                        </svg>
                        <span>Yes please, I’d like to hear about offers and services.</span>
                    </label>
                </div>
                <div class="c-checkbox">
                    <input
                        type="checkbox"
                        :id="name + '_no'"
                        :name="name"
                        value="0"
                        v-bind="errorInputAttributes"
                    />
                    <label :for="name + '_no'">
                        <svg>
                            <use xlink:href="images/svgicons.svg#checkbox"></use>
                        </svg>
                        <span>No thanks, I don’t want to hear about offers and services.</span>
                    </label>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    name: 'Terms Group',
    props: {
        name: {
            type: String,
            default: 'terms'
        },
        label: {
            type: String,
            default: 'Terms & Conditions'
        },
        help: {
            type: String,
            default: '(The legal stuff)'
        },
        hasError: {
            type: Boolean,
            default: false
        },
        errorMessage: {
            type: String,
            default: 'Please enter your name'
        }
    },
    computed: {
        errorGroupAttribute: function () {
            if (!this.hasError) {
                return {}
            }

            return {
                'data-error': true
            }
        },
        errorLabelAttributes: function () {
            if (!this.hasError) {
                return {}
            }

            return {
                'aria-label': `Error: ${this.name}`
            }
        }
    }
}
</script>
