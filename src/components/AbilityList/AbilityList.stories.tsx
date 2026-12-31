import type { Meta, StoryObj } from '@storybook/nextjs'

import AbilityList from '.'

const meta = { component: AbilityList } satisfies Meta<typeof AbilityList>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: { abilities: { str: 0, dex: 5, con: 10, int: 15, wis: 20, cha: 30 } },
  parameters: { chromatic: { disableSnapshot: false } }
}
