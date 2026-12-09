import { formatAC } from './utils'

describe('formatAC', () => {
  it('should format AC as expected', () => {
    expect(formatAC([15])).toEqual('15')
    expect(formatAC([{ ac: 15, from: ['natural armor'] }])).toEqual(
      '15 (natural armor)'
    )
    expect(
      formatAC([
        { ac: 15, from: ['natural armor'] },
        { ac: 17, condition: 'cold form only' }
      ])
    ).toEqual('15 (natural armor; 17 cold form only)')
    expect(
      formatAC([{ special: '15 + the level of the spell (natural armor)' }])
    ).toEqual('15 + the level of the spell (natural armor)')
    expect(
      formatAC([{ special: '15 + the level of the spell (natural armor)' }], 5)
    ).toEqual('20 (natural armor)')
  })
})
