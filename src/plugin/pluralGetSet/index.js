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
    Object.defineProperty(proto, `${unit}s`, {
      configurable: true,
      enumerable: true,
      get() { return this[unit] }
    })
  })
}
