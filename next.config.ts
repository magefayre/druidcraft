import config from '@newhighsco/press-start/config'
import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  redirects: () => [
    {
      source: '/beast/:slug*',
      destination: '/creature/:slug*',
      permanent: true
    }
  ]
}

export default config(nextConfig)
