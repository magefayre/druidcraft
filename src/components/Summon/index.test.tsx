import { EMPTY } from '~constants'
import { loadCreatures } from '~data/utils'
import { render, screen, within } from '~testing'

import Summon from '.'
import { CREATURE_TYPES } from './constants'
import type { SummonProps } from './types'

const creatures: Readonly<SummonProps['creatures']> =
  await loadCreatures(CREATURE_TYPES)

describe('Summon', () => {
  it('should render as expected by default', () => {
    render(<Summon creatures={creatures} />)

    const spell = screen.getByRole('combobox')

    expect(spell).toBeEnabled()
    expect(
      within(spell).getByRole('option', { name: EMPTY, selected: true })
    ).toBeVisible()
    expect(
      within(spell).getByRole('option', {
        name: 'Summon Draconic Spirit (5th)',
        selected: false
      })
    ).toBeVisible()
    expect(screen.getByRole('button')).toHaveTextContent(EMPTY)
    expect(screen.queryByRole('listitem')).not.toBeInTheDocument()
    expect(screen.queryByRole('term')).not.toBeInTheDocument()
    expect(screen.queryByRole('definition')).not.toBeInTheDocument()
  })

  it('should render as expected when spell is selected', async () => {
    const { user } = render(<Summon creatures={creatures} />)

    const spell = screen.getByRole('combobox')

    await user.selectOptions(spell, 'Summon Draconic Spirit')

    expect(
      within(spell).getByRole('option', {
        name: 'Summon Draconic Spirit (5th)',
        selected: true
      })
    ).toBeVisible()
    expect(screen.getByRole('button', { name: 'Spell' })).toHaveTextContent(
      'Summon Draconic Spirit (5th)'
    )
    expect(screen.getByRole('combobox', { name: 'Upcast' })).toBeVisible()
    expect(screen.getByRole('combobox', { name: 'Sort' })).toBeVisible()
    expect(
      screen.getByRole('heading', { name: 'Draconic Spirit' })
    ).toBeVisible()
    expect(
      screen.getByRole('button', { name: /^Summon\s1 Draconic Spirit$/ })
    ).toBeEnabled()
  })

  it('should render as expected when spell has `upcast`', async () => {
    const { user } = render(<Summon creatures={creatures} />)

    const spell = screen.getByRole('combobox', { name: 'Spell' })

    await user.selectOptions(spell, 'Summon Draconic Spirit')

    const upcast = screen.getByRole('combobox', { name: 'Upcast' })

    expect(
      within(upcast).getByRole('option', { name: EMPTY, selected: true })
    ).toBeVisible()
    expect(
      within(upcast).getByRole('option', { name: '6th', selected: false })
    ).toBeVisible()
    expect(
      within(upcast).getByRole('option', { name: '7th', selected: false })
    ).toBeVisible()
    expect(
      within(upcast).getByRole('option', { name: '8th', selected: false })
    ).toBeVisible()
    expect(
      within(upcast).getByRole('option', { name: '9th', selected: false })
    ).toBeVisible()
    expect(screen.getByRole('button', { name: 'Upcast' })).toHaveTextContent(
      EMPTY
    )

    await user.selectOptions(upcast, '6')

    expect(
      within(upcast).getByRole('option', { name: '6th', selected: true })
    ).toBeVisible()
    expect(screen.getByRole('button', { name: 'Upcast' })).toHaveTextContent(
      '6th'
    )

    await user.selectOptions(spell, 'Conjure Animal')

    expect(
      within(upcast).getByRole('option', { name: EMPTY, selected: true })
    ).toBeVisible()
    expect(screen.getByRole('button', { name: 'Upcast' })).toHaveTextContent(
      EMPTY
    )
    expect(
      within(upcast).getByRole('option', { name: '5th', selected: false })
    ).toBeVisible()
    expect(
      within(upcast).getByRole('option', { name: '7th', selected: false })
    ).toBeVisible()
    expect(
      within(upcast).getByRole('option', { name: '9th', selected: false })
    ).toBeVisible()
    expect(screen.getByRole('term')).toHaveTextContent('Max. CR')
    expect(screen.getByRole('definition')).toHaveTextContent('2')
    expect(
      screen.getByRole('button', { name: /^Summon\s8 Almirajs$/ })
    ).toBeEnabled()
  })

  it('should render as expected when spell has `creature`', async () => {
    const { user } = render(<Summon creatures={creatures} />)

    const spell = screen.getByRole('combobox', { name: 'Spell' })

    await user.selectOptions(spell, 'Giant Insect')

    let headings = screen.getAllByRole('heading')

    expect(headings).toHaveLength(4)
    expect(headings.at(0)).toHaveAccessibleName('Giant Centipede')
    expect(headings.at(-1)).toHaveAccessibleName('Giant Scorpion')
    expect(
      screen.getByRole('button', { name: /^Summon\s10 Giant Centipedes$/ })
    ).toBeEnabled()
    expect(
      screen.getByRole('button', { name: /^Summon\s1 Giant Scorpion$/ })
    ).toBeEnabled()

    const sort = screen.getByRole('combobox', { name: 'Sort' })

    await user.selectOptions(sort, 'cr:des')

    headings = screen.getAllByRole('heading')

    expect(headings.at(0)).toHaveAccessibleName('Giant Scorpion')
    expect(headings.at(-1)).toHaveAccessibleName('Giant Centipede')

    await user.selectOptions(sort, 'name')

    headings = screen.getAllByRole('heading')

    expect(headings.at(0)).toHaveAccessibleName('Giant Centipede')
    expect(headings.at(-1)).toHaveAccessibleName('Giant Wasp')

    await user.selectOptions(sort, 'name:des')

    headings = screen.getAllByRole('heading')

    expect(headings.at(0)).toHaveAccessibleName('Giant Wasp')
    expect(headings.at(-1)).toHaveAccessibleName('Giant Centipede')
  })

  it('should render as expected when spell has `limit`', async () => {
    const { user } = render(<Summon creatures={creatures} />)

    const spell = screen.getByRole('combobox', { name: 'Spell' })

    await user.selectOptions(spell, 'Conjure Elemental')

    expect(
      screen.getByRole('button', { name: /^Summon\s1 Xorn$/ })
    ).toBeEnabled()

    await user.selectOptions(spell, 'Polymorph')

    expect(
      screen.queryByRole('button', { name: /^Summon/ })
    ).not.toBeInTheDocument()
  })
})
