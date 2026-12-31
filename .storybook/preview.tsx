import '~styles/app.scss'

import { ThemeProvider } from '@newhighsco/chipset'
import type { Preview } from '@storybook/nextjs'

import componentTheme from '~theme'

const preview: Preview = {
  decorators: [
    Story => (
      <ThemeProvider themes={componentTheme}>
        <Story />
      </ThemeProvider>
    )
  ],
  parameters: { chromatic: { disableSnapshot: true } }
}

export default preview
