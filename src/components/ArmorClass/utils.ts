import { formatFormula, rollDice } from '~components/Dice/utils'
import type { Monster } from '~types'

const SPELL_LEVEL_REGEX = /the level of the spell/

export const formatAC = (ac: Monster['ac'], spellLevel?: number) => {
  const { base, detailed } = ac.reduce(
    (parsed, value) => {
      const setBase = (value: string | number, details?: string[]) => {
        if (parsed.base === undefined) {
          parsed.base = value
        } else {
          details.unshift(`${value}`)
        }

        if (details?.length) {
          parsed.detailed.push(details.join(' '))
        }
      }

      if (typeof value === 'number') {
        setBase(value)
      }

      if (typeof value !== 'number' && 'special' in value) {
        if (spellLevel && SPELL_LEVEL_REGEX.test(value.special)) {
          const { groups: { from } = {} } =
            value.special.match(/\((?<from>[^()]+)\)$/) ?? {}

          const ac = rollDice(
            formatFormula(value.special, spellLevel, SPELL_LEVEL_REGEX)
          )

          setBase(ac.value, from ? [from] : undefined)
        } else {
          setBase(value.special)
        }
      }

      if (typeof value !== 'number' && 'ac' in value) {
        setBase(value.ac, value.from ?? [value.condition])
      }

      return parsed
    },
    { base: undefined, detailed: [] }
  )

  return [base, detailed.length ? `(${detailed.join('; ')})` : undefined]
    .filter(Boolean)
    .join(' ')
}
