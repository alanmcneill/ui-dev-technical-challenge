<script setup lang="ts">
    import {
        VsContainer,
        VsRow,
        VsCol,
    } from '@visitscotland/component-library/components'
    import { attractions } from '@/data/attractions'
    import AttractionCard from '@/components/AttractionCard.vue'
</script>

<template>
    <VsContainer class="mt-075 mt-lg-200 mb-200">
        <VsRow>
            <VsCol
                v-for="attraction in attractions"
                :key="attraction.id"
                cols="12"
                sm="6"
                lg="4"
                xl="4"
                class="mb-150"
            >
                <AttractionCard :attraction="attraction" />
            </VsCol>
        </VsRow>
    </VsContainer>
</template>
