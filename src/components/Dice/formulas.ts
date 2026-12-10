import { RECHARGE } from '~constants'
import { formatModifier, formatRecharge } from '~utils/5etools'

export const d20Critical = (modifier?: string | number) => {
  if (typeof modifier === 'number') modifier = formatModifier(modifier)

  return { formula: ['1d20cs20cf1', modifier].join(''), modifier }
}

export const d6Recharge = (value?: string) => {
  const target = !!value
    ? Math.min(parseInt(value), RECHARGE.max)
    : RECHARGE.max

  return {
    formula: ['1d6cs>', target, 'cf<', target - 1].join(''),
    recharge: formatRecharge(target)
  }
}
