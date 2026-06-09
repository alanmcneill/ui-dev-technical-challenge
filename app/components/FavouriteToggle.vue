<script setup lang="ts">
    import {
        VsToggleButton,
    } from '@visitscotland/component-library/components'

    import type { Attraction } from '@/types/attraction'
    import { useFavouritesStore } from '@/stores/favourites'

    // Typed component prop for the attraction card data
    const props = defineProps<{
        attraction: Attraction
    }>()

    // Pinia store instance used to manage favourites globally
    const favourites = useFavouritesStore()

    // Helper function to determine whether the current attraction has been favourited
    const isFavourite = (id: Attraction['id']) =>
        favourites.isFavourite(id)

    // Handles ToggleButton state updates.
    // The ToggleButton emits a boolean value:
    // true  -> add to favourites
    // false -> remove from favourites
    function toggle(value: boolean) {
        if (value) {
            favourites.add(props.attraction)
        } else {
            favourites.remove(props.attraction.id)
        }
    }
</script>

<template>
    <VsToggleButton
        class="me-100 mb-100"
        :modelValue="isFavourite(props.attraction.id)"
        @update:modelValue="toggle"
        icon="fa-regular fa-heart"
        label="Add to favourites"
        pressedIcon="fa-solid fa-heart"
        pressedLabel="Remove from favourites"
        variant="default"
    />
</template>
