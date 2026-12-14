import moment from 'moment'
import MockDate from 'mockdate'
import dayjs from '../../src'
import relativeTime from '../../src/plugin/relativeTime'
import localizedFormat from '../../src/plugin/localizedFormat'
import customParseFormat from '../../src/plugin/customParseFormat'
import sk from '../../src/locale/sk'

dayjs.extend(relativeTime)
dayjs.extend(localizedFormat)
dayjs.extend(customParseFormat)

beforeEach(() => {
  MockDate.set(new Date())
})

afterEach(() => {
  MockDate.reset()
})

it('RelativeTime: Time from X', () => {
  const T = [
    [44.4, 'second'], // a few seconds
    [89.5, 'second'], // a minute
    [2, 'minute'], // 2 minutes
    [43, 'minute'], // 43 minutes
    [45, 'minute'], // an hour
    [3, 'hour'], // 3 hours
    [21, 'hour'], // 21 hours
    [1, 'day'], // a day
    [3, 'day'], // 3 day
    [25, 'day'], // 25 days
    [1, 'month'], // a month
    [2, 'month'], // 2 month
    [10, 'month'], // 10 month
    [1, 'year'], // a year
    [2, 'year'], // 2 year
    [5, 'year'], // 5 year
    [18, 'month'] // 2 years
  ]

  T.forEach((t) => {
    dayjs.locale('sk')
    moment.locale('sk')
    const dayjsDay = dayjs()
    const momentDay = moment()
    const dayjsCompare = dayjs().add(t[0], t[1])
    const momentCompare = moment().add(t[0], t[1])
    expect(dayjsDay.from(dayjsCompare))
      .toBe(momentDay.from(momentCompare))
    expect(dayjsDay.to(dayjsCompare))
      .toBe(momentDay.to(momentCompare))
    expect(dayjsDay.from(dayjsCompare, true))
      .toBe(momentDay.from(momentCompare, true))
  })
})

it('uses the genitive month in dates and the nominative for a standalone month', () => {
  const date = dayjs('2025-03-15').locale('sk')
  expect(date.format('LL')).toBe('15. marca 2025')
  expect(date.format('D MMMM')).toBe('15 marca')
  expect(date.format('MMMM')).toBe('marec')
  expect(dayjs('15. marca 2025', 'D. MMMM YYYY', 'sk', true).format('YYYY-MM-DD')).toBe('2025-03-15')
})

it('keeps the standalone months array on a direct locale import', () => {
  expect(sk.months.slice(0, 3)).toEqual(['január', 'február', 'marec'])
})

it('round-trips December in strict and non-strict localized parsing', () => {
  const date = dayjs('2025-12-15').locale('sk')
  const formatted = date.format('LL')
  expect(formatted).toBe('15. decembra 2025')
  expect(dayjs(formatted, 'LL', 'sk', true).format('YYYY-MM-DD')).toBe('2025-12-15')
  expect(dayjs(formatted, 'LL', 'sk').format('YYYY-MM-DD')).toBe('2025-12-15')
})
