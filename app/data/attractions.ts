import type { Attraction } from '@/types/attraction'

// To do
// Optimise the size and type of these images
// Can't see a way to add alt/aria text for accessibility?
import calanaisImage from '../assets/images/calanais-standing-stones.webp'
import gearrannanImage from '../assets/images/gearrannan-blackhouse-village.png'
import duncarlowayImage from '../assets/images/dun-carloway-broch.jpg'
import stornowayImage from '../assets/images/stornoway-harbour.jpg'
import rodelImage from '../assets/images/rodel-church.webp'
import luskentyreImage from '../assets/images/luskentyre-beach.jpg'

export const attractions: Attraction[] = [
  {
    id: 1,
    title: 'Callanish Stones',
    location: 'Isle of Lewis',
    description: 'Ancient standing stones older than Stonehenge.',
    image: calanaisImage,
    link: 'https://www.historicenvironment.scot/visit-a-place/places/callanish-standing-stones/'
  },
  {
    id: 2,
    title: 'Gearrannan Blackhouse Village',
    location: 'Isle of Lewis',
    description: 'Traditional blackhouses showing island history.',
    image: gearrannanImage,
    link: 'https://gearrannan.com/'
  },
  {
    id: 3,
    title: 'Dun Carloway',
    location: 'Isle of Lewis',
    description: 'The ruins of an ancient broch.',
    image: duncarlowayImage,
    link: 'https://www.historicenvironment.scot/visit-a-place/places/dun-carloway/'
  },
  {
    id: 4,
    title: 'Stornoway Harbour',
    location: 'Isle of Lewis',
    description: 'The main harbour town with shops and ferries.',
    image: stornowayImage,
    link: 'https://www.visitouterhebrides.co.uk/see-and-do/stornoway-harbour-p523561'
  },
  {
    id: 5,
    title: 'Rodel Church',
    location: 'Isle of Harris',
    description: 'Historic church with dramatic coastal views.',
    image: rodelImage,
    link: 'https://www.historicenvironment.scot/visit-a-place/places/st-clements-church/'
  },
  {
    id: 6,
    title: 'Luskentyre Beach',
    location: 'Isle of Harris',
    description: 'A famous white sand beach with turquoise water.',
    image: luskentyreImage,
    link: 'https://www.visitouterhebrides.co.uk/see-and-do/luskentyre-p523481'
  }
]
