import { useMemo } from 'react'

import type { Option } from '~components/Select'
import { DESCENDING, SEPARATOR, SORTING } from '~constants'
import type { Creature } from '~types'

const parseValue = <T>(value: T) => {
  if (value === '') return undefined
  if (typeof value === 'string' && !isNaN(Number(value))) return parseInt(value)

  return value
}

export const useFormData = <T>(selected: T, defaults: T) =>
  useMemo<T>(
    () =>
      Object.entries(defaults).reduce<T>(
        (formData, [key, value]) => ({
          ...formData,
          [key]: parseValue<T>(selected[key] ?? value)
        }),
        selected
      ),
    [selected]
  )

export const useSorting = <T extends keyof Creature>(
  filters: Record<T, unknown>
) =>
  useMemo<Option[]>(() => {
    return Object.entries(SORTING).reduce((options, [name, { min, max }]) => {
      const key = name.toLowerCase()
      const filter = filters?.[key]
      const value = [key, filter].filter(Boolean).join('.')
      const label = (a: string, b: string) => `${name}: ${a}-${b}`

      return filter !== null
        ? [
            ...options,
            { value, label: label(min, max) },
            {
              value: [value, DESCENDING].join(SEPARATOR),
              label: label(max, min)
            }
          ]
        : options
    }, [])
  }, [filters])
