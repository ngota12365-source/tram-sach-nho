import { books } from './data'

export const pendingLabel = 'Đang chờ xử lý'
export const shippingLabel = 'Đang chờ vận chuyển'
export const cashPayment = 'Thanh toán bằng tiền mặt khi nhận hàng'
export function initialStatus(payment, cart) {
  return payment === cashPayment && cart.length && cart.every(row => row.d === false)
    ? shippingLabel : pendingLabel
}
export const timing = 'Đơn hàng sẽ được xử lý trong vòng 5 phút.'
export function status(order) {
  // Orders saved by the original demo did not have an explicit status.
  if (order.cancelled) return 'Đã hủy'
  return (
    order.status ||
    (order.cart.every((row) => row.d) ? 'Hoàn thành' : 'Đang xử lý')
  )
}
export const editions = books
  .filter((book) => !book.printOnly && book.sample?.length)
  .map((book) => ({ ...book, type: 'Bản đọc mẫu', pages: book.sample }))
const editionIds = new Set(editions.map((book) => book.id))
const demoBooks = editions.filter((book) =>
  ['VH003', 'KT002', 'TL001'].includes(book.code),
)
export function accessFor(user, orders, resetSample = false) {
  const owned = new Set()
  const pending = new Set()
  for (const order of orders) {
    if (status(order) === 'Đã hủy') continue
    const target = status(order) === pendingLabel ? pending : owned
    for (const row of order.cart) {
      if (row.d && editionIds.has(row.id)) target.add(row.id)
    }
  }
  if (user === 'demo') {
    if (resetSample) owned.add(1019)
    for (const book of demoBooks) {
      if (!pending.has(book.id)) owned.add(book.id)
    }
  }
  for (const id of owned) pending.delete(id)
  return { owned: [...owned], pending: [...pending] }
}
