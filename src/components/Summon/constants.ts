import { SPELLS } from '~constants'
import type { CreatureType } from '~types'

export const CREATURE_TYPES = Object.values(SPELLS).reduce<CreatureType[]>(
  (types, { type }) => (!types.includes(type) ? [...types, type] : types),
  []
) satisfies Readonly<CreatureType[]>
