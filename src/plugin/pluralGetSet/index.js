export default (o, c) => {
  const proto = c.prototype

  const pluralAliases = [
    'milliseconds',
    'seconds',
    'minutes',
    'hours',
    'days',
    'weeks',
    'months',
    'years',
    'dates'
  ]

  pluralAliases.forEach((alias) => {
    proto[alias] = proto[alias.replace(/s$/, '')]
  })

  // These plugins may load later. weekOfYear already provides its own weeks alias.
  const optionalUnits = ['isoWeek', 'quarter']
  optionalUnits.forEach((unit) => {
    const alias = `${unit}s`
    Object.defineProperty(proto, alias, {
      configurable: true,
      enumerable: true,
      get() { return this[unit] },
      set(value) {
        // An explicit override should behave like an ordinary method assignment.
        Object.defineProperty(this, alias, {
          configurable: true,
          enumerable: true,
          writable: true,
          value
        })
      }
    })
  })
}
