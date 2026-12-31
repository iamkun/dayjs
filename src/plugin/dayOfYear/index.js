export default (o, c, d) => {
  const proto = c.prototype
  proto.dayOfYear = function (input) {
    // d(this) is for badMutable
    const dayOfYear = Math.round(d(this).startOf('day').diff(d(this).startOf('year'), 'day', true)) + 1
    return input == null ? dayOfYear : this.add(input - dayOfYear, 'day')
  }
}
