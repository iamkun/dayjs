import dayjs from '../../src'
import localizedFormat from '../../src/plugin/localizedFormat'
import '../../src/locale/gom-latn'

dayjs.extend(localizedFormat)

it('formats the day of the month in the Konkani long date', () => {
  const date = dayjs('2024-01-01T09:05:00').locale('gom-latn')
  expect(date.format('LLLL')).toBe('Somar, Janerachea 1er, 2024, AM 9:05 vazta')
})
