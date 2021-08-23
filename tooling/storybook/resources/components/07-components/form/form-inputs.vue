<template>
    <div class="c-form__input c-form__group--date" v-if="showDate">
        <input type="text" class="js-date" :name="name" :id="name" :value="value" />
        <!-- <duet-date-picker :identifier="name" :value="value" v-if="showDate"></duet-date-picker> -->
    </div>

    <div class="c-form__input" v-else>
        <input
            v-if="showInput"
            :type="type"
            :id="name"
            :name="name"
            :value="value"
            v-bind="errorInputAttributes"
        />

        <textarea
            v-if="showTextArea"
            :id="name"
            :name="name"
            :value="value"
            v-bind="errorInputAttributes"
        ></textarea>

        <select
            :id="name"
            :name="name"
            :class="selectSubitOnChange ? 'js-select-submit' : 'js-select'"
            v-if="showSelect"
            v-bind="errorInputAttributes"
        >
            <option value>Please select</option>
            <option v-for="(label, value) in options" :key="value" :value="value">
                {{ label }}
            </option>
        </select>

        <div class="c-form__input-list" v-if="showCheckboxes">
            <div class="c-checkbox" v-for="(label, value) in options" :key="value">
                <input
                    type="checkbox"
                    :id="name + '_' + value"
                    :name="name"
                    :value="value"
                    v-bind="errorInputAttributes"
                />
                <label :for="name + '_' + value">
                    <svg>
                        <use xlink:href="images/svgicons.svg#checkbox"></use>
                    </svg>

                    <span>{{ label }}</span>
                </label>
            </div>
        </div>

        <div class="c-form__input-list" v-if="showRadio">
            <div class="c-radio" v-for="(label, value) in options" :key="value">
                <input
                    type="radio"
                    :id="name + '_' + value"
                    :name="name"
                    :value="value"
                    v-bind="errorInputAttributes"
                />
                <label :for="name + '_' + value">{{ label }}</label>
            </div>
        </div>

        <div class="c-form__message" :id="name + '_error'" v-if="hasError">
            <p>{{ errorMessage }}</p>
        </div>
    </div>
</template>

<script>
import { Selects } from './selects'

const nonInputTypes = ['textarea', 'checkbox', 'radio', 'select', 'date']

let triggered = false

export default {
    name: 'form-input',
    mounted() {
        if (this.type !== 'select') {
            return
        }

        this.$nextTick(() => {
            if (!triggered) {
                triggered = true
                Selects()
            }
        })
    },
    unmounted() {
        triggered = false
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
        },
        selectSubitOnChange: {
            type: Boolean,
            default: false
        }
    },
    computed: {
        showInput: function () {
            return !nonInputTypes.includes(this.type)
        },
        showTextArea: function () {
            return this.type === 'textarea'
        },
        showSelect: function () {
            return this.type === 'select'
        },
        showCheckboxes: function () {
            return this.type === 'checkbox'
        },
        showRadio: function () {
            return this.type === 'radio'
        },
        showDate: function () {
            return this.type === 'date'
        },
        errorInputAttributes: function () {
            if (!this.hasError) {
                return this.inputAttributes
            }

            return {
                'aria-describedby': this.name + '_error',
                ...this.inputAttributes
            }
        }
    }
}
</script>
