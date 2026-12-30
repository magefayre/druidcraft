import type { CreatureDetailsProps } from '~components/Creature/types'
import Tags from '~components/Tags'

import { formatAC } from './utils'

type Props = Pick<CreatureDetailsProps, 'ac' | 'spellLevel'>

const ArmorClass = ({ ac, spellLevel }: Props) => (
  <Tags>{formatAC(ac, spellLevel)}</Tags>
)

export default ArmorClass
