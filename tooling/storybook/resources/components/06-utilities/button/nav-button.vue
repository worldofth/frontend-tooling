<template>
    <button
        class="u-btn u-btn--nav-btn js-nav-btn"
        aria-label="Open Menu"
        data-size="small"
        data-shadow="hide"
        aria-expanded="false"
        aria-controls="navList"
    >
        <span>{{ label }}</span>
        <div class="u-btn__background"></div>
        <div class="u-btn__icon u-hamburger" aria-hidden="true" focusable="false">
            <div><span></span></div>
        </div>
    </button>
</template>

<script>
export default {
    name: 'nav-button',
    props: {
        label: {
            type: String,
            default: 'Menu'
        }
    }
}
</script>
