<template>
    <div class="c-form__group c-form__group--submit l-5-7">
        <div class="c-form__label">
            <label>{{ label }}</label>
            <p v-if="help">{{ help }}</p>
        </div>
        <div class="c-form__input">
            <Button :isBtnTag="true" :label="btnLabel" :colour="'white'" />
        </div>
    </div>
</template>

<script>
import { Button } from '../../06-utilities/vue-index'

export default {
    name: 'Terms Group',
    components: {
        Button
    },
    props: {
        label: {
            type: String,
            default: 'Happy with your details?'
        },
        help: {
            type: String,
            default: '(Let’s get the ball rolling)'
        },
        btnLabel: {
            type: String,
            default: 'SEND ENQUIRY'
        }
    }
}
</script>
