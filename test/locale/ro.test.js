import dayjs from '../../src'
import relativeTime from '../../src/plugin/relativeTime'
import ro from '../../src/locale/ro'

dayjs.extend(relativeTime)

it('uses de in Romanian relative time according to the last two digits', () => {
  const base = dayjs('2020-01-01').locale('ro')
  const cases = [
    [19, 'minute', 'peste 19 minute'],
    [-20, 'minute', 'acum 20 de minute'],
    [20, 'hour', 'peste 20 de ore'],
    [21, 'day', 'peste 21 de zile'],
    [3, 'month', 'peste 3 luni'],
    [100, 'year', 'peste 100 de ani'],
    [101, 'year', 'peste 101 ani'],
    [119, 'year', 'peste 119 ani'],
    [120, 'year', 'peste 120 de ani']
  ]

  cases.forEach(([count, unit, expected]) => {
    expect(base.to(base.add(count, unit))).toBe(expected)
  })
  expect(base.to(base.add(30, 'minute'), true)).toBe('30 de minute')
})

it('keeps fractional counts from custom rounding without de', () => {
  expect(ro.relativeTime.mm(20.5)).toBe('20.5 minute')
})
