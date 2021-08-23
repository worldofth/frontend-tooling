<template>
    <div class="sg-colour">
        <div class="sg-colour__cat" v-for="(colourCat, name) in colours" :key="name">
            <p>
                <strong>{{ name }}</strong>
            </p>
            <div class="sg-colour__list">
                <div class="sg-colour__item" v-for="(colour, subName) in colourCat" :key="subName">
                    <div v-if="subName.includes('grad')" :style="{ backgroundImage: colour }"></div>
                    <div
                        v-if="!subName.includes('grad')"
                        :style="{ backgroundColor: colour }"
                    ></div>
                    <span>{{ name + '-' + subName }}</span>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
const colours = {
    primary: {
        50: '#1c9ad7',
        75: '#dbf0fa',
        'o-20': 'rgba(28, 154, 215, 0.2)',
        grad: 'linear-gradient(to top, #339, #1c9ad7)'
    },
    primaryAlt: {
        50: '#1B93D0'
    },
    secondary: {
        50: '#339',
        75: '#4747c2'
    },
    tertiary: {
        50: '#f0f0fa'
    },
    neutral: {
        0: '#000',
        75: '#f5f5f5',
        100: '#fff',
        'o-5': 'rgba(0, 0, 0, 0.05)',
        'o-10': 'rgba(0, 0, 0, 0.1)',
        'o-20': 'rgba(0, 0, 0, 0.2)',
        'o-30': 'rgba(0, 0, 0, 0.3)',
        'o-50': 'rgba(0, 0, 0, 0.5)',
        'o-60': 'rgba(0, 0, 0, 0.6)',
        grad: 'linear-gradient(to top, rgba(0, 0, 0, 0), var(--neutral-o-60))',
        'grad-o-30': 'linear-gradient(to top, rgba(0, 0, 0, 0), var(--neutral-o-30))'
    }
}

export default {
    name: 'colours',
    data() {
        return {
            colours
        }
    }
}
</script>

<style lang="scss">
.sg-colour {
    &__cat {
        & + & {
            margin-top: 15px;
        }
    }

    p + * {
        margin-top: 5px;
    }

    &__list {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(0, 150px));
        gap: 30px;
    }

    &__item {
        border: 1px solid #ccc;

        div {
            height: 75px;
        }

        span {
            display: block;
            padding: 0 5px;
            border-top: 1px solid #ccc;
        }
    }
}
</style>
