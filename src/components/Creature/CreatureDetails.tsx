import { Card, classNames } from '@newhighsco/chipset'
import type { FC } from 'react'
import { titleCase } from 'title-case'

import AbilityList from '~components/AbilityList'
import ActionList from '~components/ActionList'
import ArmorClass from '~components/ArmorClass'
import DefinitionList, { Definition } from '~components/DefinitionList'
import HitPoints from '~components/HitPoints'
import { SPELLS } from '~constants'
import {
  formatCR,
  formatDamage,
  formatList,
  formatModifier,
  formatPB,
  formatSource,
  formatSpeed,
  getPassivePerception
} from '~utils/5etools'

import { IMAGE_SIZE } from './constants'
import styles from './CreatureDetails.module.scss'
import type { CreatureDetailsProps } from './types'
import { summary, tokenURL } from './utils'

const ModifierList = <T extends string>({
  term,
  modifiers
}: {
  term: string
  modifiers?: Partial<Record<T, number>>
}) => {
  if (!modifiers) return null

  return (
    <Definition term={term}>
      {formatList(
        Object.keys(modifiers).map(key =>
          [titleCase(key), formatModifier(modifiers[key])].join(' ')
        )
      )}
    </Definition>
  )
}

const CreatureDetails: FC<CreatureDetailsProps> = ({
  ability,
  ac,
  action = [],
  alignment,
  bonus,
  condition,
  dialog,
  cr,
  hp,
  immune,
  languages,
  legendary,
  name,
  reaction,
  resist,
  save,
  senses = [],
  source,
  size,
  skill,
  speed,
  spell,
  spellLevel = SPELLS[spell]?.level,
  trait,
  type,
  vulnerable
}) => (
  <Card
    heading={
      <>
        <h1>{name}</h1>
        <p>{summary({ size, type, alignment })}</p>
      </>
    }
    image={{
      src: tokenURL({ source, name }),
      priority: true,
      width: IMAGE_SIZE,
      height: IMAGE_SIZE
    }}
    theme={{
      root: styles.root,
      heading: styles.heading,
      content: styles.content,
      copy: styles.copy,
      image: styles.image
    }}
    className={dialog && styles.dialog}
  >
    <div className={styles.column}>
      <DefinitionList>
        <Definition term="Armor Class">
          <ArmorClass ac={ac} spellLevel={spellLevel} />
        </Definition>
        <Definition term="Hit Points">
          {'special' in hp ? (
            hp.special
          ) : (
            <HitPoints
              name={name}
              max={hp.average}
              placeholder={hp.formula}
              readOnly={!dialog}
            />
          )}
        </Definition>
        <Definition term="Speed">{formatSpeed(speed)}</Definition>
      </DefinitionList>
      <AbilityList abilities={ability} />
      <DefinitionList>
        <ModifierList term="Saving Throws" modifiers={save} />
        <ModifierList term="Skills" modifiers={skill} />
        {vulnerable && (
          <Definition term="Vulnerabilities">
            {formatDamage(vulnerable, 'vulnerable')}
          </Definition>
        )}
        {resist && (
          <Definition term="Resistances">
            {formatDamage(resist, 'resist')}
          </Definition>
        )}
        {(immune || condition) && (
          <Definition term="Immunities">
            {formatDamage(immune, 'immune', condition)}
          </Definition>
        )}
        <Definition term="Senses">
          {formatList([
            ...senses,
            `passive Perception ${getPassivePerception(ability.wis, skill?.perception)}`
          ])}
        </Definition>
        <Definition term="Languages">{formatList(languages)}</Definition>
        <Definition term="Challenge">
          {formatCR(cr)} {cr !== undefined && <>(PB {formatPB(cr)})</>}
        </Definition>
      </DefinitionList>
    </div>
    <div className={styles.column}>
      <ActionList heading="Traits" actions={trait} spellLevel={spellLevel} />
      <ActionList heading="Actions" actions={action} spellLevel={spellLevel} />
      <ActionList
        heading="Legendary Actions"
        actions={legendary}
        spellLevel={spellLevel}
      />
      <ActionList
        heading="Bonus Actions"
        actions={bonus}
        spellLevel={spellLevel}
      />
      <ActionList
        heading="Reactions"
        actions={reaction}
        spellLevel={spellLevel}
      />
    </div>
    <div className={classNames(styles.column, styles.full)}>
      <DefinitionList>
        <Definition term="Source">
          <em>{formatSource(source)}</em>
        </Definition>
      </DefinitionList>
    </div>
  </Card>
)

export default CreatureDetails
