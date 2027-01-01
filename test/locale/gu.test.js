import dayjs from '../../src'
import relativeTime from '../../src/plugin/relativeTime'
import '../../src/locale/gu'

dayjs.extend(relativeTime)

it('uses Gujarati past and future forms', () => {
  const date = dayjs('2026-05-15').locale('gu')
  expect(date.subtract(2, 'day').from(date)).toBe('2 દિવસ પહેલાં')
  expect(date.add(2, 'day').from(date)).toBe('2 દિવસમાં')
})

it('inflects Gujarati months with and without a suffix', () => {
  const date = dayjs('2026-05-15').locale('gu')
  const nextMonth = date.add(1, 'month')
  const twoMonths = date.add(2, 'month')
  expect(nextMonth.from(date, true)).toBe('એક મહિનો')
  expect(nextMonth.from(date)).toBe('એક મહિનામાં')
  expect(twoMonths.from(date, true)).toBe('2 મહિના')
  expect(twoMonths.from(date)).toBe('2 મહિનામાં')
  expect(date.from(twoMonths)).toBe('2 મહિના પહેલાં')
})
