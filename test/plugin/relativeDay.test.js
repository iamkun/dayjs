import MockDate from 'mockdate'
import dayjs from '../../src'
import utc from '../../src/plugin/utc'
import timezone from '../../src/plugin/timezone'
import isToday from '../../src/plugin/isToday'
import isTomorrow from '../../src/plugin/isTomorrow'
import isYesterday from '../../src/plugin/isYesterday'

dayjs.extend(utc)
dayjs.extend(timezone)
dayjs.extend(isToday)
dayjs.extend(isTomorrow)
dayjs.extend(isYesterday)

afterEach(() => {
  MockDate.reset()
})

it('uses the calendar day in each time zone at the same instant', () => {
  MockDate.set('2021-01-01T04:00:00Z')
  const tokyo = dayjs().tz('Asia/Tokyo')
  const losAngeles = dayjs().tz('America/Los_Angeles')
  expect(tokyo.isToday()).toBe(true)
  expect(losAngeles.isToday()).toBe(true)
  expect(tokyo.isTomorrow()).toBe(false)
  expect(losAngeles.isYesterday()).toBe(false)
  expect(tokyo.subtract(1, 'day').isYesterday()).toBe(true)
  expect(losAngeles.add(1, 'day').isTomorrow()).toBe(true)
})

it('compares calendar days across the spring daylight saving transition', () => {
  // 11:30 pm on March 14 in New York, after the clocks moved forward.
  MockDate.set('2021-03-15T03:30:00Z')
  const zone = 'America/New_York'
  expect(dayjs.tz('2021-03-13 12:00', zone).isYesterday()).toBe(true)
  expect(dayjs.tz('2021-03-14 00:30', zone).isToday()).toBe(true)
  expect(dayjs.tz('2021-03-15 00:30', zone).isTomorrow()).toBe(true)
})

it('keeps the same day throughout the repeated hour in autumn', () => {
  MockDate.set('2021-11-07T06:30:00Z')
  const first = dayjs('2021-11-07T05:30:00Z').tz('America/New_York')
  expect(first.isToday()).toBe(true)
  expect(first.isYesterday()).toBe(false)
  expect(first.isTomorrow()).toBe(false)
})
