<template>
    <div class="u-skip-to-content-btn">
        <Button
            :icon="'down-arrow'"
            :isTextIconBtn="true"
            :label="'Skip to content'"
            :url="'#content'"
            :colour="'white'"
        />
    </div>
</template>

<script>
import Button from '../button/button.vue'

export default {
    name: 'skip to content btn',
    components: {
        Button
    }
}
</script>
