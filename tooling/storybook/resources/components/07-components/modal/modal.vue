<template>
    <div class="l-wrapper">
        <div>
            <InfoButton :infoId="'dyn-test'" />
        </div>
        <ModalContainer />
    </div>
</template>

<script>
import ModalContainer from './modal-container.vue'
import { InfoButton } from '../../06-utilities/vue-index'
import { Modals } from './index'

window.modals = window.modals || []

window.modals.push({
    id: 'dyn-test',
    title: 'Here to help',
    image: `<img src="images/tmp-modal.png" alt="tmp-modal">`,
    header: 'How do I find my DX tracking number?',
    content: `<p>The company who is sending you an item for delivery via DX may have asked us to send you a text with the tracking number in advance.</p>
                    <p>If DX have attempted to make a delivery to you, and this was not completed, the courier will have left you a ‘calling card’.</p>
                    <p>On the calling card, you will find either a tracking or consignment number that you can use to track your item or (if available) book a redelivery.</p>`,
    link: '<a href="#">Get further Help & Support</a>',
    btnlabel: 'got it'
})

let triggered = false

export default {
    name: 'modal-test',
    components: {
        ModalContainer,
        InfoButton
    },
    mounted() {
        this.$nextTick(() => {
            if (!triggered) {
                Modals()
                triggered = true
            }
        })
    },
    unmounted() {
        triggered = false
    }
}
</script>
