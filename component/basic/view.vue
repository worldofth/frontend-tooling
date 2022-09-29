<template>
    <div>
        <p>{{ label }}</p>
    </div>
</template>

<script>
export default {
    name: '%{slug}name%',
    props: {
        label: {
            type: String,
            default: '%{cap}name%'
        }
    }
}
</script>
