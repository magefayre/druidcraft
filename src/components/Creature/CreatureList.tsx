import { List, SmartLink } from '@newhighsco/chipset'
import { useWakeLock } from '@reactuses/core'
import { type FC, type MouseEventHandler, useRef, useState } from 'react'
import useSWR from 'swr'

import Dialog from '~components/Dialog'
import { DiceTray } from '~components/Dice'

import { CreatureCard, CreatureDetails } from '.'
import styles from './CreatureList.module.scss'
import type { CreatureListProps } from './types'

const CreatureList: FC<CreatureListProps> = ({
  creatures,
  isCreatureDisabled,
  isCreatureLimited,
  ratings,
  speedLimits,
  spellLevel
}) => {
  const dialogRef = useRef(null)
  const [href, setHref] = useState<string>(null)
  const { data } = useSWR(href ? ['/api', href].join('/') : null, (...args) =>
    fetch(...args).then(res => res.json())
  )
  const { request: open, release: closed } = useWakeLock()
  const toggle = { open, closed }

  if (!creatures?.length) return null

  const handleClick: MouseEventHandler<HTMLAnchorElement> = async e => {
    e.preventDefault()

    const { pathname } = new URL((e.target as HTMLAnchorElement).href)

    setHref(pathname)

    dialogRef.current.showModal()
  }

  dialogRef.current?.addEventListener('toggle', (event: ToggleEvent) => {
    toggle[event.newState]?.()
  })

  return (
    <>
      <List unstyled className={styles.root}>
        {creatures.map((creature, index) => {
          const { name, rating, source, speed } = creature

          return (
            <li key={`${source}/${name}`} className={styles.item}>
              <CreatureCard
                disabled={isCreatureDisabled?.(creature)}
                limit={isCreatureLimited?.(creature)}
                name={name}
                priority={index < 12}
                rating={ratings ? rating?.[ratings] : undefined}
                source={source}
                speed={speed}
                speedLimits={speedLimits}
                renderLink={props => (
                  <SmartLink
                    {...props}
                    onClick={handleClick}
                    prefetch={false}
                  />
                )}
              />
            </li>
          )
        })}
      </List>
      <Dialog ref={dialogRef}>
        {data && <CreatureDetails {...data} dialog spellLevel={spellLevel} />}
        <DiceTray />
      </Dialog>
    </>
  )
}

export default CreatureList
