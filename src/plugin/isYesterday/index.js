export default (o, c, d) => {
  const proto = c.prototype
  proto.isYesterday = function () {
    return this.clone().add(1, 'day').isSame(d(), 'day')
  }
}
