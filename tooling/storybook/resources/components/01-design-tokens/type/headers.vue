<template>
    <div>
        <h1>H1 - {{ message }}</h1>
        <h2>H2 - {{ message }}</h2>
        <h3>H3 - {{ message }}</h3>
        <h4>H4 - {{ message }}</h4>
        <h5>H5 - {{ message }}</h5>
        <h6>H6 - {{ message }}</h6>
        <p>p - {{ message }}</p>
        <p>
            <strong>strong - {{ message }}</strong>
        </p>
    </div>
</template>

<script>
export default {
    name: 'headers',
    props: {
        message: {
            type: String,
            default: 'The quick brown fox jumps over the lazy dog'
        }
    }
}
</script>
