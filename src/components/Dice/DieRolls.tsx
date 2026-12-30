import { classNames } from '@newhighsco/chipset'
import type { DiceRollResult, DieRoll } from 'dice-roller-parser'
import { Fragment } from 'react'

import styles from './DieRolls.module.scss'

type Props = Pick<DiceRollResult, 'rolls'>

const DieRoll = ({ critical, value }: DieRoll) => (
  <span className={critical && styles[critical]}>{value}</span>
)

const DieRolls = ({ rolls }: Props) => (
  <span className={classNames({ [styles.bracket]: rolls.length > 1 })}>
    <span className={styles.content}>
      {rolls.map((roll, index) => (
        <Fragment key={index}>
          {index > 0 && <span>+</span>}
          <DieRoll {...(roll as DieRoll)} />
        </Fragment>
      ))}
    </span>
  </span>
)

export default DieRolls
