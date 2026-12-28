import dayjs from '../../src'
import preParsePostFormat from '../../src/plugin/preParsePostFormat'
import '../../src/locale/hi'

dayjs.extend(preParsePostFormat)

afterEach(() => {
  dayjs.locale('en')
})

it('round trips a Hindi date and time with Devanagari digits', () => {
  dayjs.locale('hi')
  const format = 'YYYY-MM-DD HH:mm:ss'
  const text = '२०२४-०२-२९ १८:३६:५७'
  const date = dayjs(text)
  expect(date.format(format)).toBe(text)
  expect(date.locale('en').format(format)).toBe('2024-02-29 18:36:57')
})

it('formats Hindi month names and digits together', () => {
  expect(dayjs('2025-07-18').locale('hi').format('D MMMM YYYY')).toBe('१८ जुलाई २०२५')
})
