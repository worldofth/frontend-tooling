<template>
    <figure class="u-media" :data-size="size" :data-type="type">
        <div class="u-media__wrap">
            <img :src="'images/' + image" :alt="alt" />
        </div>
    </figure>
</template>

<script>
export default {
    name: 'media',
    props: {
        size: {
            type: String,
            default: ''
        },
        type: {
            type: String,
            default: ''
        },
        image: {
            type: String,
            default: 'tmp-header.jpg'
        },
        alt: {
            type: String,
            default: 'tmp-header'
        }
    }
}
</script>
