<template>
    <fieldset class="c-form__group c-form__group--fieldset l-5-7" v-bind="errorGroupAttribute">
        <div class="c-form__label">
            <legend v-bind="errorLabelAttributes">{{ label }}</legend>
            <p v-if="help">{{ help }}</p>
        </div>
        <FormInput v-bind="inputProps" />
    </fieldset>
</template>

<script>
import FormInput from './form-inputs.vue'

export default {
    name: 'Fieldset Group',
    components: {
        FormInput
    },
    props: {
        name: {
            type: String,
            default: 'test'
        },
        type: {
            type: String,
            default: 'text'
        },
        value: {
            type: String
        },
        label: {
            type: String,
            default: 'Label'
        },
        help: {
            type: String
        },
        options: {
            type: Object,
            default: function () {
                return {
                    item1: 'Item 1',
                    item2: 'Item 2',
                    item3: 'Item 3',
                    item4: 'Item 4'
                }
            }
        },
        inputAttributes: {
            type: Object,
            default: function () {
                return {}
            }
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
        inputProps: function () {
            return {
                name: this.name,
                type: this.type,
                value: this.value,
                options: this.options,
                inputAttributes: this.inputAttributes,
                hasError: this.hasError,
                errorMessage: this.errorMessage
            }
        },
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
