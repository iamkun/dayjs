import dayjs from '../../src'
import relativeTime from '../../src/plugin/relativeTime'
import '../../src/locale/tet'

dayjs.extend(relativeTime)

it('distinguishes a few seconds from a minute', () => {
  const now = dayjs('2024-01-01').locale('tet')
  expect(now.subtract(10, 'second').from(now)).toBe('segundu balun liuba')
  expect(now.add(10, 'second').from(now)).toBe('iha segundu balun')
  expect(now.add(1, 'minute').from(now)).toBe('iha minutu ida')
})
