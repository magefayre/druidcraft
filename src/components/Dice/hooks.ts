import type { RollBase } from 'dice-roller-parser'
import type { Dispatch, SetStateAction } from 'react'
import { useLocalStorage } from 'usehooks-ts'

import { rollDice } from './utils'

const MAX = 10

export const useDiceTray = <T extends RollBase>(): [
  rolls: T[],
  saveRoll: Dispatch<SetStateAction<string>>,
  clearTray: () => void
] => {
  const [rolls, setRolls, clearTray] = useLocalStorage<T[]>('diceTray', [], {
    initializeWithValue: false
  })

  const saveRoll = (formula: string) => {
    const roll = rollDice<T>(formula)

    setRolls(rolls => [roll, ...rolls.slice(0, MAX - 1)])
  }

  return [rolls, saveRoll, clearTray]
}
