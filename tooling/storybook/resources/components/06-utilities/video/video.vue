<template>
    <figure class="u-media">
        <div class="u-media__wrap">
            <div class="u-video js-video">
                <div class="u-video__player">
                    <div :data-youtube-id="youtubeID"></div>
                </div>
                <button class="u-video__overlay js-video-btn">
                    <img class="u-video__image" :src="'images/' + image" :alt="alt" />
                    <div class="u-video__icon">
                        <div class="u-video__btn" aria-label="Play Video">
                            <svg aria-hidden="true" focusable="false">
                                <use xlink:href="images/svgicons.svg#play"></use>
                            </svg>
                        </div>
                    </div>
                </button>
            </div>
        </div>
    </figure>
</template>

<script>
import { SetupVideos } from './video'

export default {
    name: 'video-utility',
    mounted() {
        SetupVideos()
    },
    props: {
        youtubeID: {
            type: String,
            default: '9jHwwJgSTR4'
        },
        image: {
            type: String,
            default: 'tmp-large-image.jpg'
        },
        alt: {
            type: String,
            default: 'tmp-large-image'
        }
    }
}
</script>
