/**
 * Stock photography (Pexels free licence). Replace with your own photos of
 * Brotherhood members (with their written consent) as soon as you can:
 * drop files in /public/photos/ and change `src` to e.g. '/photos/hero.webp'.
 */
export type Photo = {
  src: string
  alt: string
  credit: string
  page: string
}

const pexels = (id: number) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb`

export const photos = {
  hero: {
    src: pexels(27081969),
    alt: 'A group of young men standing together outdoors',
    credit: 'Vision Safaris Tanzania / Pexels',
    page: 'https://www.pexels.com/photo/portrait-of-friends-27081969/',
  },
  community: {
    src: pexels(12825608),
    alt: 'Two young men together on a street in Nairobi',
    credit: 'Pexels',
    page: 'https://www.pexels.com/photo/men-wearing-jersey-shirts-12825608/',
  },
  closing: {
    src: pexels(27081973),
    alt: 'Three young men standing side by side in a rural setting',
    credit: 'Vision Safaris Tanzania / Pexels',
    page: 'https://www.pexels.com/photo/portrait-of-men-in-jackets-in-village-27081973/',
  },
} satisfies Record<string, Photo>
