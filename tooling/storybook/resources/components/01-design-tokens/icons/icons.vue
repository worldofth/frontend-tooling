<template>
    <div class="sg-icons">
        <div class="sg-icons__item" v-for="(icon, index) in compIcons" :key="index">
            <svg :style="{ fill: icon.fill, color: icon.color }">
                <use :xlink:href="'images/svgicons.svg#' + icon.name"></use>
            </svg>
            <span>{{ icon.name }}</span>
        </div>
    </div>
</template>

<script>
export default {
    name: 'Icons',
    data() {
        return {
            iconsList: [
                'alert',
                'angle',
                'angle2',
                'arrow-down-large',
                'arrow-down-small',
                'arrow-right',
                'breadcrumb',
                'calendar',
                'checkbox',
                'customer-queries',
                'customer-service',
                'delivery-general',
                'delivery-routes',
                'depot',
                'document-exchange',
                'down-arrow',
                'download',
                'employee-experience',
                'employees',
                'experience',
                'feedback',
                'help',
                'hub',
                {
                    name: 'info',
                    fill: '#339',
                    color: '#fff'
                },
                'items-delivered',
                'items-handled',
                'large-cta-btn-overlay',
                'left',
                {
                    name: 'linkedin',
                    fill: '#339',
                    color: '#fff'
                },
                'logo',
                'major-retailers',
                'oval',
                {
                    name: 'play',
                    fill: '#339',
                    color: '#fff'
                },
                'plus',
                'professional-exchange',
                'quote-mark',
                'region',
                'right',
                'sale-accounts',
                'search',
                'specimen',
                {
                    name: 'tick',
                    fill: '#339',
                    color: '#fff'
                },
                'trailers',
                'vehicle-fleet'
            ]
        }
    },
    computed: {
        compIcons: function () {
            return this.iconsList.map((el) => {
                if (typeof el === 'string') {
                    return {
                        name: el
                    }
                }
                return el
            })
        }
    }
}
</script>

<style lang="scss">
.sg-icons {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(0, 150px));
    justify-content: center;
    gap: 30px;

    &__item {
        border: 1px solid #ccc;

        svg {
            height: 150px;
            width: 100%;
        }

        span {
            display: block;
            padding: 0 5px;
            border-top: 1px solid #ccc;
        }
    }
}
</style>
