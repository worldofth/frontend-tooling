<template>
    <form action="#" class="c-form js-form">
        <div class="c-form__errors js-form-errors">
            <!-- <h3 class="u-visually-hidden">There are 2 errors in thir form</h3>
            <p><strong>Global error message to go here</strong></p>
            <ul>
                <li>
                    <a href="#name">The name is empty</a>
                </li>
                <li>
                    <a href="#name">The name is empty</a>
                </li>
            </ul> -->
        </div>

        <FormGroup :label="'First Name'" :name="'fName'" :type="'text'" />
        <FormGroup :label="'Email'" :name="'email'" :type="'email'" />
        <FormGroup
            :label="'Phone'"
            :help="'(So our team can contact you)'"
            :name="'phone'"
            :type="'tel'"
        />
        <FormGroup :label="'comment'" :name="'comment'" :type="'textarea'" />
        <FormGroup :label="'Select'" :name="'select'" :type="'select'" />
        <FormGroup :label="'checkboxes'" :name="'checkboxes'" :type="'checkbox'" />
        <FormGroup :label="'Radio'" :name="'radio'" :type="'radio'" />
        <TermsGroup />
        <SubmitGroup />
    </form>
</template>

<script>
import { FormController } from './controller'

import FormGroup from './group.vue'
import TermsGroup from './terms-group.vue'
import SubmitGroup from './submit-group.vue'

let triggered = false

export default {
    name: 'form-component',
    components: {
        FormGroup,
        TermsGroup,
        SubmitGroup
    },
    mounted() {
        this.$nextTick(() => {
            if (!triggered) {
                triggered = true
                FormController('.js-form', false, false, this.$el)
            }
        })
    },
    unmounted() {
        triggered = false
    }
}
</script>
