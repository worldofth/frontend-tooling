<template>
    <component :is="componentType" v-bind="$props" />
</template>

<script>
import FieldsetGroup from './fieldset-group.vue'
import FormGroup from './form-group.vue'

const fieldsetTypes = ['checkbox', 'radio']

export default {
    name: 'group-component',
    components: {
        FieldsetGroup,
        FormGroup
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
        componentType: function () {
            return fieldsetTypes.includes(this.type) ? 'FieldsetGroup' : 'FormGroup'
        }
    }
}
</script>
