import type { ReactNode } from 'react'
import { titleCase } from 'title-case'

import { ActionLabel, ActionName } from '~components/ActionList'
import { DiceRoller } from '~components/Dice'
import { RECHARGE } from '~constants'
import type { Skill } from '~types'
import { formatModifier, formatRecharge } from '~utils/5etools'

import type { Attack, Tag, TagOptions } from './types'

const ATTACKS = {
  ms: 'Melee Spell',
  mw: 'Melee Weapon',
  rs: 'Ranged Spell',
  rw: 'Ranged Weapon',
  'ms,rs': 'Melee or Ranged Spell',
  'mw,rw': 'Melee or Ranged Weapon'
} satisfies Readonly<Record<Attack, string>>

export const TAGS = {
  action: action => action,
  atk: ([attack]) => <ActionLabel>{ATTACKS[attack]} Attack</ActionLabel>,
  book: ([label]) => label,
  condition: condition => condition,
  creature: creature => creature,
  damage: ([formula], { label, spellLevel }) => (
    <DiceRoller
      formula={formula}
      label={[label, '(damage)'].join(' ')}
      spellLevel={spellLevel}
    />
  ),
  dc: ([save]) => `DC ${save}`,
  dice: ([formula]) => <DiceRoller formula={formula} />,
  filter: ([label]) => label,
  frequency: ([label]) => {
    const { groups: { times, each } = {} } =
      label.match(/(?<times>\d+)(?<each>e)?/) ?? {}

    return (
      <ActionLabel subheading>
        {times
          ? [`${times}/day`, each && 'each'].filter(Boolean).join(' ')
          : label}
      </ActionLabel>
    )
  },
  h: () => <ActionLabel>Hit</ActionLabel>,
  hit: ([value], { label }) => {
    const modifier = formatModifier(parseInt(value))

    return (
      <DiceRoller
        formula={['1d20', modifier].join(' ')}
        label={[label, '(to hit)'].join(' ')}
      >
        {modifier}
      </DiceRoller>
    )
  },
  hitYourSpellAttack: () => 'your spell attack modifier',
  hom: () => <ActionLabel>Hit or Miss</ActionLabel>,
  item: ([name, , label]) => label ?? name,
  m: () => <ActionLabel>Miss</ActionLabel>,
  recharge: ([value], { label }) => {
    const target = !!value
      ? Math.min(parseInt(value), RECHARGE.max)
      : RECHARGE.max

    return (
      <>
        (Recharge{' '}
        <DiceRoller
          formula={`1d6cf<${target}`}
          label={[label, '(recharge)'].join(' ')}
        >
          {formatRecharge(target)}
        </DiceRoller>
        )
      </>
    )
  },
  sense: sense => sense,
  skill: ([skill]) => skill as Skill,
  spell: ([spell]) => titleCase(spell),
  status: status => status,
  subheading: label => <ActionName subheading>{label}</ActionName>,
  table: ([label]) => label
} satisfies Readonly<
  Record<Tag, (args: string[], options?: TagOptions) => ReactNode>
>
