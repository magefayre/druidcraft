import { rollDice } from '~components/Dice/utils'
import { render, screen } from '~testing'

import Tags from '.'

vi.mock('~components/Dice/utils', async importOriginal => ({
  ...(await importOriginal()),
  rollDice: vi.fn()
}))

describe('Tags', () => {
  it('should render nothing by default', () => {
    const { container } = render(<Tags />)

    expect(container.firstChild).toBeNull()
  })

  describe('@action', () => {
    it('should render as expected', () => {
      render(<Tags>{`{@action Disengage}`}</Tags>)

      expect(screen.getByText('Disengage')).toBeVisible()
    })
  })

  describe('@atk', () => {
    it('should render as expected', () => {
      render(<Tags>{`{@atk mw}`}</Tags>)

      expect(screen.getByText('Melee Weapon Attack')).toBeVisible()
    })
  })

  describe('@book', () => {
    it('should render as expected', () => {
      render(<Tags>{`{@book chapter 7|DMG|7|Other Rewards}`}</Tags>)

      expect(screen.getByText('chapter 7')).toBeVisible()
    })
  })

  describe('@condition', () => {
    it('should render as expected', () => {
      render(<Tags>{`{@condition incapacitated}`}</Tags>)

      expect(screen.getByText('incapacitated')).toBeVisible()
    })
  })

  describe('@creature', () => {
    it('should render as expected', () => {
      render(<Tags>{`{@creature elk}`}</Tags>)

      expect(screen.getByText('elk')).toBeVisible()
    })
  })

  describe('@damage', () => {
    it('should render as expected', async () => {
      const { rerender, user } = render(
        <Tags label="Bite">{`{@damage 1d4 - 1}`}</Tags>
      )

      let button = screen.getByRole('button', { name: '1d4 - 1' })

      expect(button).toBeEnabled()

      await user.click(button)

      expect(rollDice).toHaveBeenLastCalledWith('1d4 - 1 Bite (damage)')

      rerender(
        <Tags label="Bite" spellLevel={5}>
          {'{@damage 1d6 + 4 + summonSpellLevel}'}
        </Tags>
      )

      button = screen.getByRole('button', { name: '1d6 + 4 + 5' })

      expect(button).toBeEnabled()

      await user.click(button)

      expect(rollDice).toHaveBeenLastCalledWith('1d6 + 4 + 5 Bite (damage)')

      rerender(<Tags label="Bite">{'{@damage + 1d6 }'}</Tags>)

      button = screen.getByRole('button', { name: '+ 1d6' })

      expect(button).toBeEnabled()

      await user.click(button)

      expect(rollDice).toHaveBeenLastCalledWith('+ 1d6 Bite (damage)')
    })
  })

  describe('@dc', () => {
    it('should render as expected', () => {
      render(<Tags>{`{@dc 14}`}</Tags>)

      expect(screen.getByText('DC 14')).toBeVisible()
    })
  })

  describe('@dice', () => {
    it('should render as expected', () => {
      render(<Tags>{`{@dice d20}`}</Tags>)

      expect(screen.getByRole('button', { name: 'd20' })).toBeEnabled()
    })
  })

  describe('@filter', () => {
    it('should render as expected', () => {
      render(<Tags>{`{@filter supernatural charm|rewards|type=charm}`}</Tags>)

      expect(screen.getByText('supernatural charm')).toBeVisible()
    })
  })

  describe('@frequency', () => {
    it('should render as expected', () => {
      const { rerender } = render(<Tags>{`{@frequency At will}`}</Tags>)

      expect(screen.getByRole('heading', { name: 'At will' })).toBeVisible()

      rerender(<Tags>{`{@frequency 1`}</Tags>)

      expect(screen.getByRole('heading', { name: '1/day' })).toBeVisible()

      rerender(<Tags>{`{@frequency 2e}`}</Tags>)

      expect(screen.getByRole('heading', { name: '2/day each' })).toBeVisible()
    })
  })

  describe('@h', () => {
    it('should render as expected', () => {
      render(<Tags>{`{@h}`}</Tags>)

      expect(screen.getByText('Hit')).toBeVisible()
    })
  })

  describe('@hit', () => {
    it('should render as expected', async () => {
      const { user } = render(<Tags label="Bite">{`{@hit 1}`}</Tags>)

      const button = screen.getByRole('button', { name: '+1' })

      expect(button).toBeEnabled()

      await user.click(button)

      expect(rollDice).toHaveBeenLastCalledWith('1d20cs20cf1+1 Bite (to hit)')
    })
  })

  describe('@hitYourSpellAttack', () => {
    it('should render as expected', () => {
      render(<Tags>{`{@hitYourSpellAttack}`}</Tags>)

      expect(screen.getByText('your spell attack modifier')).toBeVisible()
    })
  })

  describe('@hom', () => {
    it('should render as expected', () => {
      render(<Tags>{`{@hom}`}</Tags>)

      expect(screen.getByText('Hit or Miss')).toBeVisible()
    })
  })

  describe('@item', () => {
    it('should render as expected', () => {
      const { rerender } = render(<Tags>{`{@item leather armor|PHB}`}</Tags>)

      expect(screen.getByText('leather armor')).toBeVisible()

      rerender(<Tags>{`{@item plate armor|PHB|plate}`}</Tags>)

      expect(screen.getByText('plate')).toBeVisible()
    })
  })

  describe('@m', () => {
    it('should render as expected', () => {
      render(<Tags>{`{@m}`}</Tags>)

      expect(screen.getByText('Miss')).toBeVisible()
    })
  })

  describe('@recharge', () => {
    it('should render as expected', async () => {
      const { rerender, user } = render(
        <Tags label="Bite">{`{@recharge}`}</Tags>
      )

      expect(screen.getByText(/Recharge/)).toBeVisible()

      let button = screen.getByRole('button', { name: '6' })

      expect(button).toBeEnabled()

      await user.click(button)

      expect(rollDice).toHaveBeenLastCalledWith('1d6cs>6cf<5 Bite (recharge)')

      rerender(<Tags label="Bite">{`{@recharge 5}`}</Tags>)

      button = screen.getByRole('button', { name: '5-6' })

      expect(button).toBeEnabled()

      await user.click(button)

      expect(rollDice).toHaveBeenLastCalledWith('1d6cs>5cf<4 Bite (recharge)')
    })
  })

  describe('@sense', () => {
    it('should render as expected', () => {
      render(<Tags>{`{@sense darkvision}`}</Tags>)

      expect(screen.getByText('darkvision')).toBeVisible()
    })
  })

  describe('@skill', () => {
    it('should render as expected', () => {
      render(<Tags>{`{@skill Perception}`}</Tags>)

      expect(screen.getByText('Perception')).toBeVisible()
    })
  })

  describe('@spell', () => {
    it('should render as expected', () => {
      render(<Tags>{`{@spell dancing lights}`}</Tags>)

      expect(screen.getByText('Dancing Lights')).toBeVisible()
    })
  })

  describe('@status', () => {
    it('should render as expected', () => {
      render(<Tags>{`{@status concentration}`}</Tags>)

      expect(screen.getByText('concentration')).toBeVisible()
    })
  })

  describe('@subheading', () => {
    it('should render as expected', () => {
      render(<Tags>{`{@subheading 1-2: Bolstering Treat}`}</Tags>)

      expect(
        screen.getByRole('heading', { name: '1-2: Bolstering Treat' })
      ).toBeVisible()
    })
  })

  describe('@table', () => {
    it('should render as expected', () => {
      render(<Tags>{`{@table short-term madness|DMG}`}</Tags>)

      expect(screen.getByText('short-term madness')).toBeVisible()
    })
  })
})
