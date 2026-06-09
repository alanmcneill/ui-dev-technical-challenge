import { defineStore } from 'pinia'
import type { Attraction } from '@/types/attraction'

// Global Pinia store used to manage favourited attractions
export const useFavouritesStore = defineStore('favourites', {

    // Centralised favourites state
    state: () => ({
        items: [] as Attraction[],
    }),

    actions: {

        // Adds an attraction to favourites if it has not already been added
        add(attraction: Attraction) {
            if (!this.items.find(i => i.id === attraction.id)) {
                this.items.push(attraction)
            }
        },

        // Removes a favourite using the attraction ID
        remove(id: Attraction['id']) {
            this.items = this.items.filter(i => i.id !== id)
        },

        // Convenience toggle used by the UI to add/remove favourites from a single action
        toggle(attraction: Attraction) {
            const exists = this.items.some(
                i => i.id === attraction.id
            )

            if (exists) {
                this.remove(attraction.id)
            } else {
                this.add(attraction)
            }
        },

        // Returns whether a specific attraction currently exists in the favourites list
        isFavourite(id: Attraction['id']) {
            return this.items.some(i => i.id === id)
        },
    },
})
