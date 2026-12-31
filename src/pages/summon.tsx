import type { GetStaticProps, NextPage } from 'next'

import { CREATURE_TYPES } from '~components/Summon/constants'
import { loadCreatures } from '~data/utils'
import SummonLayout, { type SummonLayoutProps } from '~layouts/summon'
import { canonicalUrl } from '~utils/urls'

const meta = {
  title: 'Summon',
  description:
    'Druid summoning spells - Never struggle with choosing what to summon as a Druid in D&D 5e again',
  canonical: canonicalUrl('summon')
}

type Props = Omit<SummonLayoutProps, 'meta'>

const SummonPage: NextPage<Props> = props => (
  <SummonLayout meta={meta} {...props} />
)

export const getStaticProps = (async () => {
  const creatures = await loadCreatures(CREATURE_TYPES)

  return { props: { creatures } }
}) satisfies GetStaticProps

export default SummonPage
