<template>
    <div class="sg-timings">
        <div class="sg-timings" v-for="timing in timings" :key="timing">
            <p>
                <strong>{{ timing }} on hover</strong>
            </p>
            <div class="sg-timings__box" :data-type="timing"></div>
        </div>
    </div>
</template>

<script>
const timings = ['userActive', 'userInactive', 'scrollActive']

export default {
    data() {
        return {
            timings
        }
    }
}
</script>

<style lang="scss">
@import '../easings/_easings.scss';
@import './_timings.scss';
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

.sg-timings {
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

        &[data-type]:hover:after {
            animation-name: exampleEasings;
            animation-timing-function: $easeOut;
        }

        &[data-type='userActive']:hover:after {
            animation-duration: $userActive;
        }

        &[data-type='userInactive']:hover:after {
            animation-duration: $userInactive;
        }

        &[data-type='scrollActive']:hover:after {
            animation-timing-function: $easeOutCubic;
            animation-duration: $scrollActive;
        }
    }
}
</style>
