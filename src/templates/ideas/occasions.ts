export const OCCASIONS = [
  { id: 'party', name: 'Party' },
  { id: 'vacation', name: 'Vacation' },
  { id: 'photo-dump', name: 'Photo dump' },
  { id: 'birthday', name: 'Birthday' },
  { id: 'anniversary', name: 'Anniversary' },
  { id: 'wedding', name: 'Wedding' },
  { id: 'graduation', name: 'Graduation' },
  { id: 'baby', name: 'Baby' },
  { id: 'holidays', name: 'Holidays' },
  { id: 'diwali', name: 'Diwali' },
  { id: 'new-year', name: 'New Year' },
  { id: 'summer', name: 'Summer' },
  { id: 'road-trip', name: 'Road trip' },
  { id: 'food', name: 'Food' },
  { id: 'pets', name: 'Pets' },
  { id: 'fitness', name: 'Fitness' },
  { id: 'concert', name: 'Concert' },
  { id: 'year-recap', name: 'Year recap' },
  { id: 'valentines', name: "Valentine's" },
  { id: 'romantic', name: 'Romantic' },
  { id: 'halloween', name: 'Halloween' },
  { id: 'city-break', name: 'City break' },
  { id: 'hiking', name: 'Outdoors' },
  { id: 'friends', name: 'Friends' },
] as const

export type Occasion = (typeof OCCASIONS)[number]['id']

const COLLECTIONS: Record<string, readonly string[]> = { love: ['romantic', 'valentines', 'anniversary', 'wedding'] }

export const OCCASION_FILTERS = [{ id: 'all', name: 'All' }, { id: 'love', name: 'Love' }, ...OCCASIONS] as const

export type OccasionFilter = (typeof OCCASION_FILTERS)[number]['id']

export function inOccasion(occasion: string, filter: string): boolean {
  return filter === 'all' || occasion === filter || !!COLLECTIONS[filter]?.includes(occasion)
}
