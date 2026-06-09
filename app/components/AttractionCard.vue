<script setup lang="ts">
    import {
        VsHeading,
        VsCard,
        VsImg,
        VsLink,
        VsBody,
        VsDetail,
    } from '@visitscotland/component-library/components'

    import type { Attraction } from '@/types/attraction'

    // Reusable toggle component responsible for
    // managing favourite state and interactions
    import FavouriteToggle from '@/components/FavouriteToggle.vue'

    // Typed attraction data passed into the card
    defineProps<{
        attraction: Attraction
    }>()
</script>

<template>
    <!-- Reusable attraction display card -->
    <VsCard card-style="elevated">

        <!-- Card image -->
        <template #vs-card-header>
            <VsImg
                :src="attraction.image"
                class="w-100 aspect-ratio-3-2 rounded-1 object-fit-cover img-zoom-on-hover"
            />
        </template>

        <!-- Main card content -->
        <template #vs-card-body>
            <div class="px-075">

                <!-- Attraction title with external link -->
                <VsHeading level="3" heading-style="heading-xs">
                    <VsLink
                        :href="attraction.link"
                        variant="secondary"
                        iconSize="xs"
                        type="external"
                        noVisitedStyles="false"
                    >
                        {{ attraction.title }}
                    </VsLink>
                </VsHeading>

                <!-- Location and description -->
                <VsBody class="card-content mb-150">
                    <VsDetail
                        color="tertiary"
                        icon="fa-regular fa-location-dot"
                        iconVariant="tertiary"
                        noMargins
                        size="small"
                    >
                        {{ attraction.location }}
                    </VsDetail>

                    <p class="truncate-2-lines">
                        {{ attraction.description }}
                    </p>
                </VsBody>

            </div>
        </template>

        <!-- Favourite interaction -->
        <template #vs-card-footer>
            <div class="d-flex justify-content-end align-items-end">

                <!-- Encapsulated favourites behaviour -->
                <FavouriteToggle :attraction="attraction" />

            </div>
        </template>

    </VsCard>
</template>
