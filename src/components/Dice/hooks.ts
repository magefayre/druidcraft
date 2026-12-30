import { useLocalStorage } from '@reactuses/core'
import type { RollBase } from 'dice-roller-parser'
import type { Dispatch, SetStateAction } from 'react'

import { rollDice } from './utils'

const MAX = 10

export const useDiceTray = <T extends RollBase>(): [
  rolls: T[],
  saveRoll: Dispatch<SetStateAction<string>>,
  clearTray: () => void
] => {
  const defaults = []
  const [rolls, setRolls] = useLocalStorage<T[]>('diceTray', defaults)

  const saveRoll = (formula: string) => {
    const roll = rollDice<T>(formula.replace(/^\W+/, '').trim())

    setRolls(rolls => [roll, ...rolls.slice(0, MAX - 1)])
  }

  return [rolls, saveRoll, () => setRolls(defaults)]
}
