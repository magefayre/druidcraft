import type { DiceRollResult, DieRoll } from 'dice-roller-parser'

import styles from './DieRoll.module.scss'

type Props = Pick<DiceRollResult, 'rolls' | 'value'>

const DieRoll = ({ rolls, value }: Props) => {
  const { critical } = rolls.at(0) as DieRoll

  return <span className={critical && styles[critical]}>{value}</span>
}

export default DieRoll
