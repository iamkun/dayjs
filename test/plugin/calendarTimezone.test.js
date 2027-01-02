import MockDate from 'mockdate'
import dayjs from '../../src'
import calendar from '../../src/plugin/calendar'
import timezone from '../../src/plugin/timezone'
import utc from '../../src/plugin/utc'

dayjs.extend(calendar)
dayjs.extend(utc)
dayjs.extend(timezone)

afterEach(() => {
  MockDate.reset()
})

it('uses the same calendar day for one instant expressed with different offsets', () => {
  const instant = dayjs.utc('2024-01-01T12:00:00Z')
  const east = instant.utcOffset(14)
  const west = instant.utcOffset(-10)
  expect(east.calendar(west)).toBe('Today at 2:00 AM')
  expect(west.calendar(east)).toBe('Today at 2:00 AM')
  expect(instant.calendar(east)).toBe('Today at 12:00 PM')
  expect(instant.local().calendar(east)).toBe(instant.local().calendar(instant.local()))
})

it('compares against now in the named zone at a year boundary', () => {
  MockDate.set('2024-01-01T04:00:00Z')
  const date = dayjs().tz('America/Los_Angeles')
  expect(date.calendar()).toBe('Today at 8:00 PM')
  expect(date.calendar(new Date())).toBe('Today at 8:00 PM')
  expect(date.calendar(dayjs().tz('Asia/Tokyo'))).toBe('Today at 8:00 PM')
})

it('uses the zone offset at each instant across daylight saving changes', () => {
  const zone = 'America/New_York'
  const spring = dayjs.utc('2024-03-11T04:00:00Z').tz(zone)
  const fall = dayjs.utc('2024-11-04T05:00:00Z').tz(zone)
  expect(spring.calendar(dayjs.utc('2024-03-10T04:30:00Z'))).toBe('Monday at 12:00 AM')
  expect(fall.calendar(dayjs.utc('2024-11-03T04:30:00Z'))).toBe('Tomorrow at 12:00 AM')
})

it('counts midnight before the Unix epoch in the receiver offset', () => {
  const date = dayjs.utc('1969-12-31T22:00:00Z').utcOffset(2)
  expect(date.calendar(dayjs.utc('1969-12-31T21:59:59Z'))).toBe('Tomorrow at 12:00 AM')
})
