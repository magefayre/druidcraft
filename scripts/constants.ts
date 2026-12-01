export const VERSION = 'v1.221.10'
export const BASE = {
  img: new URL(
    `https://raw.githubusercontent.com/5etools-mirror-3/5etools-2014-img/refs/tags/${VERSION}/`
  ),
  rating: new URL('https://rpgbot.net/dnd5/characters/'),
  src: new URL(
    `https://raw.githubusercontent.com/5etools-mirror-3/5etools-2014-src/refs/tags/${VERSION}/`
  )
}
export const RATING_SELECTOR = '*[class^="rating-"]'
