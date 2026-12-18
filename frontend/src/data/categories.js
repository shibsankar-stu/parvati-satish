import {
  imgGasStove,
  imgCooker,
  imgInduction,
  imgTawa,
  imgMixer,
  imgMasala,
  imgKadai,
  aboutKitchen,
} from '../assets/media'

export const categories = [
  {
    id: 'gas-chulha',
    name: 'Gas Chulha',
    shortName: 'Chulha',
    slug: 'gas-chulha',
    description: 'ISI-marked 1, 2, 3 and 4 burner gas stoves for everyday Indian cooking.',
    image: imgGasStove,
    accent: '#c05621',
  },
  {
    id: 'pressure-cooker',
    name: 'Pressure Cooker',
    shortName: 'Pressure Cooker',
    slug: 'pressure-cooker',
    description: 'Aluminium and stainless steel cookers from 2 litres to family size.',
    image: imgCooker,
    accent: '#9a3412',
  },
  {
    id: 'induction',
    name: 'Induction',
    shortName: 'Induction',
    slug: 'induction',
    description: 'Energy-efficient induction cooktops and compatible cookware.',
    image: imgInduction,
    accent: '#7c2d12',
  },
  {
    id: 'non-stick',
    name: 'Non-Stick Cookware',
    shortName: 'Non-Stick',
    slug: 'non-stick',
    description: 'Tawa, kadai and fry pans with durable non-stick coating.',
    image: imgTawa,
    accent: '#b45309',
  },
  {
    id: 'mixer-spare-parts',
    name: 'Mixer Grinder Spare Parts',
    shortName: 'Mixer Spare Parts',
    slug: 'mixer-spare-parts',
    description: 'Jars, blades, couplers, motors and lids that fit popular mixers.',
    image: imgMixer,
    accent: '#92400e',
  },
  {
    id: 'mixer-accessories',
    name: 'Mixer Accessories',
    shortName: 'Mixer Accessories',
    slug: 'mixer-accessories',
    description: 'Chutney jars, juicer attachments and handy mixer extras.',
    image: imgMixer,
    accent: '#a16207',
  },
  {
    id: 'gas-spare-parts',
    name: 'Gas Stove Spare Parts',
    shortName: 'Gas Spare Parts',
    slug: 'gas-spare-parts',
    description: 'Brass burners, lighters, ISI hoses and regulators.',
    image: imgGasStove,
    accent: '#c2410c',
  },
  {
    id: 'kitchen-accessories',
    name: 'Kitchen Accessories',
    shortName: 'Kitchen Accessories',
    slug: 'kitchen-accessories',
    description: 'Knives, boards, masala dabbas and everyday kitchen tools.',
    image: imgMasala,
    accent: '#b45309',
  },
  {
    id: 'cookware',
    name: 'Cookware',
    shortName: 'Cookware',
    slug: 'cookware',
    description: 'Steel topes, copper-bottom handis and traditional kadhais.',
    image: imgKadai,
    accent: '#9a3412',
  },
  {
    id: 'household',
    name: 'Household Products',
    shortName: 'Household',
    slug: 'household',
    description: 'Storage, bottles and everyday home essentials.',
    image: aboutKitchen,
    accent: '#78716c',
  },
]

export const homeCategories = categories.filter((c) =>
  ['gas-chulha', 'pressure-cooker', 'induction', 'non-stick', 'mixer-spare-parts', 'kitchen-accessories'].includes(c.id)
)

export function getCategoryBySlug(slug) {
  return categories.find((c) => c.slug === slug)
}
