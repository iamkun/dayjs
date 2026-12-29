import dayjs from '../../src'
import advancedFormat from '../../src/plugin/advancedFormat'
import '../../src/locale/ta'

dayjs.extend(advancedFormat)

test('Tamil day ordinals include the suffix without changing D', () => {
  expect(dayjs('2024-01-01').locale('ta').format('D Do')).toBe('1 1வது')
  expect(dayjs('2024-01-23').locale('ta').format('Do')).toBe('23வது')
})
