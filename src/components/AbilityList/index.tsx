import type { FC } from 'react'

import DefinitionList, { Definition } from '~components/DefinitionList'
import { DiceRoller } from '~components/Dice'
import { d20Critical } from '~components/Dice/formulas'
import type { Abilities } from '~types'
import { getModifier } from '~utils/5etools'

import styles from './AbilityList.module.scss'

type Props = { abilities?: Abilities }

const AbilityList: FC<Props> = ({ abilities }) => {
  if (!abilities) return null

  return (
    <DefinitionList className={styles.root}>
      {Object.entries(abilities).map(([ability, value]) => {
        const term = ability.toUpperCase()
        const { formula, modifier } = d20Critical(getModifier(value))

        return (
          <Definition key={ability} term={term}>
            <DiceRoller formula={formula} label={term}>
              {value} ({modifier})
            </DiceRoller>
          </Definition>
        )
      })}
    </DefinitionList>
  )
}

export default AbilityList
