import {
  DiceRoller,
  type DiceRollResult,
  type ExpressionRoll,
  type RollBase,
  type RollType
} from 'dice-roller-parser'
import type { ReactNode } from 'react'

import Die from './Die'
import DieRoll from './DieRoll'

const roller = new DiceRoller()

const RENDERERS = {
  die: ({ count, die, rolls, value }: DiceRollResult) => {
    return (
      <>
        <Die count={count} die={die} /> <DieRoll rolls={rolls} value={value} />
      </>
    )
  },
  expressionroll: (roll: ExpressionRoll) => {
    const output = []

    if (!!roll.dice.length) {
      roll.dice.forEach((dice, index) => {
        output.push(renderRoll(dice), roll.ops[index])
      })
    }

    output.push('=', roll.value)

    return output as ReactNode
  },
  number: ({ value }) => value
} as Readonly<Record<RollType, (roll: RollBase) => ReactNode>>

const SPELL_LEVEL_REGEX = /summonSpellLevel/

export const parseFormula = (
  formula: string,
  spellLevel: number,
  regex = SPELL_LEVEL_REGEX
) => {
  if (spellLevel && regex.test(formula)) {
    return formula.replace(regex, `${spellLevel}`)
  }

  return formula
}

export const renderRoll = (roll: RollBase) =>
  RENDERERS[roll.type]?.(roll) ?? JSON.stringify(roll, null, 2)

export const rollDice = <T extends RollBase>(formula: string) => {
  const input = roller.parse(formula)

  return roller.rollParsed(input) as T
}
