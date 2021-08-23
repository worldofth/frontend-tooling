<template>
    <div class="l-wrapper" style="--block-space-multi: 4">
        <div class="l-halves">
            <div class="test"></div>
            <div>
                <div class="u-sticky">
                    <h2>Sticky</h2>
                </div>
            </div>
        </div>
        <div>
            <div class="test"></div>
        </div>
    </div>
</template>

<script>
export default {
    name: 'Sticky'
}
</script>

<style lang="scss" scoped>
.test {
    min-height: 150vh;
    background-color: #000;
}
</style>
