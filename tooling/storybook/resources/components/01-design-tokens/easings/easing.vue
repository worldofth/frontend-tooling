<template>
    <div class="sg-easings">
        <div class="sg-easings__item" v-for="easing in easings" :key="easing">
            <p>
                <strong>{{ easing }}</strong>
            </p>
            <div class="sg-easings__box" :data-type="easing"></div>
        </div>
    </div>
</template>

<script>
const easings = ['easeOut', 'easeOutExpo', 'easeOutQuart', 'easeOutCubic', 'easeInExpo']

export default {
    data() {
        return {
            easings
        }
    }
}
</script>

<style lang="scss">
@import './easings';
@import '../colour/colour';
@import '../../02-tools/design-token';

@keyframes exampleEasings {
    0% {
        transform: scaleX(0);
    }

    100% {
        transform: scaleX(1);
    }
}

.sg-easings {
    &__item {
        & + & {
            margin-top: 15px;
        }
    }

    p + * {
        margin-top: 5px;
    }

    &__box {
        position: relative;
        width: 350px;
        height: 30px;
        background-color: get-color('secondary', 50);

        &:after {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background-color: get-color('primary', 50);
            transform-origin: left;
        }

        &[data-type]:after {
            animation-name: exampleEasings;
            animation-duration: 2000ms;
            animation-iteration-count: infinite;
            animation-direction: alternate;
        }

        &[data-type='easeOut']:after {
            animation-timing-function: $easeOut;
        }

        &[data-type='easeOutExpo']:after {
            animation-timing-function: $easeOutExpo;
        }

        &[data-type='easeOutQuart']:after {
            animation-timing-function: $easeOutQuart;
        }

        &[data-type='easeOutCubic']:after {
            animation-timing-function: $easeOutCubic;
        }

        &[data-type='easeInExpo']:after {
            animation-timing-function: $easeInExpo;
        }
    }
}
</style>
