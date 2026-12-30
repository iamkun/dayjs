import moment from 'moment'
import MockDate from 'mockdate'
import dayjs from '../../src'
import relativeTime from '../../src/plugin/relativeTime'
import preParsePostFormat from '../../src/plugin/preParsePostFormat'
import localeData from '../../src/plugin/localeData'
import utc from '../../src/plugin/utc'
import '../../src/locale/ar'

dayjs.extend(utc)
dayjs.extend(localeData)
dayjs.extend(relativeTime)
dayjs.extend(preParsePostFormat)

beforeEach(() => {
  MockDate.set(new Date())
})

afterEach(() => {
  MockDate.reset()
})

it('keeps fixed-offset day boundaries when only the instance uses Arabic digits', () => {
  const date = dayjs.utc('2025-05-01T07:00:00Z').utcOffset(330).locale('ar')
  expect(date.startOf('day').valueOf()).toBe(Date.UTC(2025, 3, 30, 18, 30))
  expect(date.endOf('day').valueOf()).toBe(Date.UTC(2025, 4, 1, 18, 30) - 1)
  expect(date.isSame(date, 'day')).toBe(true)
  expect(date.valueOf()).toBe(Date.UTC(2025, 4, 1, 7))
})

it('Format Month with locale function', () => {
  for (let i = 0; i <= 7; i += 1) {
    const dayjsAR = dayjs().locale('ar').add(i, 'day')
    const momentAR = moment().locale('ar').add(i, 'day')
    const testFormat1 = 'DD MMMM YYYY MMM'
    const testFormat2 = 'MMMM'
    const testFormat3 = 'MMM'
    expect(dayjsAR.format(testFormat1)).toEqual(momentAR.format(testFormat1))
    expect(dayjsAR.format(testFormat2)).toEqual(momentAR.format(testFormat2))
    expect(dayjsAR.format(testFormat3)).toEqual(momentAR.format(testFormat3))
  }
})

it('Preparse with locale function', () => {
  for (let i = 0; i <= 7; i += 1) {
    dayjs.locale('ar')
    const momentAR = moment().locale('ar').add(i, 'day')
    expect(dayjs(momentAR.format()).format()).toEqual(momentAR.format())
  }
})

it('RelativeTime: Time from X gets formatted', () => {
  const T = [
    [44.4, 'second', 'منذ ثانية واحدة']
  ]

  T.forEach((t) => {
    dayjs.locale('ar')
    expect(dayjs().from(dayjs().add(t[0], t[1])))
      .toBe(t[2])
  })
})

it('Format meridiem with locale function', () => {
  for (let i = 0; i <= 23; i += 1) {
    const hour = dayjs()
      .startOf('day')
      .add(i, 'hour')
    const meridiem = i > 12 ? 'م' : 'ص'
    expect(hour.locale('ar').format('A')).toBe(`${meridiem}`)
  }
})
