import { type FC, Fragment } from 'react'

import { TAGS } from './constants'
import type { TagOptions } from './types'

type TagsProps = TagOptions & { children?: string }

const Tags: FC<TagsProps> = ({ label, spellLevel, children }) => {
  if (!children) return null

  return children.split(/{|}/).map((match, index) => {
    const { groups: { tag, args = '' } = {} } =
      match.match(/@(?<tag>\w+)(\s(?<args>.+))?/) ?? {}

    return (
      <Fragment key={[index, match].join()}>
        {TAGS[tag]?.(args.split('|'), { label: label?.trim(), spellLevel }) ??
          match}
      </Fragment>
    )
  })
}

export default Tags
