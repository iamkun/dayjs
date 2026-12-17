import dayjs from '../../src'
import isoWeek from '../../src/plugin/isoWeek'
import quarterOfYear from '../../src/plugin/quarterOfYear'
import pluralGetSet from '../../src/plugin/pluralGetSet'

dayjs.extend(isoWeek)
dayjs.extend(quarterOfYear)
dayjs.extend(pluralGetSet)

const aliases = ['isoWeeks', 'quarters']
aliases.forEach((alias) => {
  it(`allows a later plugin to wrap ${alias}`, () => {
    const date = dayjs('2024-05-15')
    const previous = date[alias]
    const other = dayjs()
    other[alias] = () => 42
    expect(date[alias]).toBe(previous)
    const wrapper = jest.fn(previous)
    dayjs.extend((_, Dayjs) => {
      Dayjs.prototype[alias] = wrapper
    })

    expect(date[alias]()).toBe(previous.call(date))
    expect(date[alias](1).valueOf()).toBe(previous.call(date, 1).valueOf())
    expect(wrapper).toHaveBeenCalledWith(1)
    expect(other[alias]()).toBe(42)
  })
})
