<script setup lang="ts">
    import {
        VsContainer,
        VsRow,
        VsCol,
        VsHeading,
    } from '@visitscotland/component-library/components'

    import AttractionCard from '@/components/AttractionCard.vue'

    // Global favourites state
    import { useFavouritesStore } from '@/stores/favourites'

    const favourites = useFavouritesStore()
</script>

<template>
    <!-- Section displaying all favourited attractions -->
    <VsContainer class="mt-200 mb-200">

        <VsHeading
            level="2"
            heading-style="heading-m"
            class="mb-150"
        >
            Your Favourites
        </VsHeading>

        <!-- Responsive favourites grid -->
        <VsRow v-if="favourites.items.length > 0">

            <VsCol
                v-for="attraction in favourites.items"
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

        <!-- Empty state -->
        <p v-else class="text-muted">
            You haven't added any favourites yet.
        </p>

    </VsContainer>
</template>
