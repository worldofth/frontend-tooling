<template>
    <div class="l-wrapper">
        <div class="l-two-thirds">
            <div>
                <p>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Aut exercitationem,
                    enim, est ex illo voluptas ducimus nulla eius architecto, sequi rem? Harum,
                    facilis. Libero, provident maxime numquam doloremque quos quas!...
                    <button class="u-read-more" aria-expanded="false" aria-controls="readMore">
                        continue reading
                    </button>
                </p>

                <div class="u-read-more__wrap">
                    <div class="u-read-more__container" role="region" id="readMore" hidden>
                        <div class="u-read-more__content">
                            <p>
                                Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quisquam
                                similique corporis tenetur inventore, dolore velit modi architecto
                                nesciunt dicta impedit ad totam doloremque. Quia similique maiores
                                dolore voluptate alias impedit.
                            </p>
                            <p>
                                Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quisquam
                                similique corporis tenetur inventore, dolore velit modi architecto
                                nesciunt dicta impedit ad totam doloremque. Quia similique maiores
                                dolore voluptate alias impedit.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import { ReadMore } from './readmore'

export default {
    name: 'readmore',
    mounted() {
        ReadMore()
    }
}
</script>
