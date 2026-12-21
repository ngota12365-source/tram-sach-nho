export const shippingThreshold = 200000
export const standardFee = 25000
export const giaLaiFee = 15000

export function isGiaLai(city = '') {
  const normalized = city.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().trim()
  return /^(?:tinh\s+)?gia[\s-]*lai$/.test(normalized)
}

export function deliveryFee(subtotal, hasPaper, giaLai) {
  if (!hasPaper || subtotal >= shippingThreshold) return 0
  return giaLai ? giaLaiFee : standardFee
}

const vietnamDate = new Intl.DateTimeFormat('vi-VN', {
  timeZone: 'Asia/Ho_Chi_Minh', day: '2-digit', month: '2-digit', year: 'numeric',
})

export function deliveryDate(placedAt, giaLai = false, now = Date.now()) {
  const date = new Date(placedAt)
  if (!giaLai) date.setUTCDate(date.getUTCDate() + 3)
  const day = vietnamDate.format(date)
  if (day === vietnamDate.format(now)) return 'Hôm nay (' + day + ')'
  return day
}
