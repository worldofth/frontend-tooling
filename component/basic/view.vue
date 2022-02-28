<template>
    <div>
        <p>{{ label }}</p>
    </div>
</template>

<script>
export default {
    name: '%{slug}name%',
    props: {
        label: String,
        default: '%{cap}name%'
    }
}
</script>
