import {
  DiceRoller,
  type DiceRollResult,
  type ExpressionRoll,
  type RollBase,
  type RollType
} from 'dice-roller-parser'
import type { ReactNode } from 'react'

import Die from './Die'
import DieRolls from './DieRolls'

const roller = new DiceRoller()

const RENDERERS = {
  die: ({ count, die, rolls }: DiceRollResult) => (
    <>
      <Die count={count} die={die} /> <DieRolls rolls={rolls} />
    </>
  ),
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

const parseFormula = (formula: string) => formula.replace(/^\W+/, '').trim()

export const formatFormula = (
  formula: string,
  spellLevel: number,
  regex = SPELL_LEVEL_REGEX
) => {
  if (spellLevel && regex.test(formula)) {
    formula = formula.replace(regex, `${spellLevel}`)
  }

  return formula.trim()
}

export const renderRoll = (roll: RollBase) =>
  RENDERERS[roll.type]?.(roll) ?? JSON.stringify(roll, null, 2)

export const rollDice = <T extends RollBase>(formula: string) => {
  const input = roller.parse(parseFormula(formula))

  return roller.rollParsed(input) as T
}
