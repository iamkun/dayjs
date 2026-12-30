export default (o, c, d) => {
  const proto = c.prototype
  proto.isTomorrow = function () {
    return this.clone().subtract(1, 'day').isSame(d(), 'day')
  }
}
