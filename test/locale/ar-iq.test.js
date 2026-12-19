import MockDate from 'mockdate'
import dayjs from '../../src'
import relativeTime from '../../src/plugin/relativeTime'
import '../../src/locale/ru'
import locale from '../../src/locale/ar-iq'

dayjs.extend(relativeTime)

beforeEach(() => {
  MockDate.set(new Date())
})

afterEach(() => {
  MockDate.reset()
})

it('Meridiem', () => {
  dayjs.locale(locale)
  expect(dayjs('2020-01-01 03:00:00').locale('ar-iq').format('A')).toEqual('ص')
  expect(dayjs('2020-01-01 11:00:00').locale('ar-iq').format('A')).toEqual('ص')
  expect(dayjs('2020-01-01 16:00:00').locale('ar-iq').format('A')).toEqual('م')
  expect(dayjs('2020-01-01 20:00:00').locale('ar-iq').format('A')).toEqual('م')
})

it('starts the week on Saturday', () => {
  const thursday = dayjs('2026-01-01').locale('ar-iq')
  expect(thursday.startOf('week').format('YYYY-MM-DD')).toBe('2025-12-27')
  expect(thursday.startOf('week').day()).toBe(6)
})
