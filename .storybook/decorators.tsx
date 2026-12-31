import { ThemeProvider } from '@newhighsco/chipset'
import type { Decorator } from '@storybook/nextjs'

import componentTheme from '~theme'

export const WithTheme: Decorator = Story => (
  <ThemeProvider themes={componentTheme}>
    <Story />
  </ThemeProvider>
)
