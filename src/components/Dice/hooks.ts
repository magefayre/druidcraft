import { useLocalStorage } from '@reactuses/core'
import { DiceRoller, type RollBase } from 'dice-roller-parser'
import type { Dispatch, SetStateAction } from 'react'

const MAX = 10
const roller = new DiceRoller()

export const useDiceTray = <T extends RollBase>(): [
  rolls: T[],
  saveRoll: Dispatch<SetStateAction<string>>,
  clearTray: () => void
] => {
  const defaults = []
  const [rolls, setRolls] = useLocalStorage<T[]>('diceTray', defaults)

  const saveRoll = (formula: string) => {
    const input = roller.parse(formula)
    const roll = roller.rollParsed(input) as T

    setRolls(rolls => [roll, ...rolls.slice(0, MAX - 1)])
  }

  return [rolls, saveRoll, () => setRolls(defaults)]
}
