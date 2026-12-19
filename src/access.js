import { inventory } from './data'
import { notes } from './notes'
import { stories } from './stories'

export const pendingLabel = 'Đang chờ xử lý'
export const timing = 'Đơn hàng sẽ được xử lý trong vòng 5 phút.'
export function status(order) {
  // Orders saved by the original demo did not have an explicit status.
  if (order.cancelled) return 'Đã hủy'
  return (
    order.status ||
    (order.cart.every((row) => row.d) ? 'Hoàn thành' : 'Đang xử lý')
  )
}
export const editions = [
  ...stories,
  ...inventory
    .filter((b) => b.sample || notes[b.id])
    .map((b) => ({
      ...b,
      type: b.sample ? 'Bản đọc mẫu' : 'Ghi chú đọc sách',
      pages:
        b.sample || notes[b.id].map((text, i) => ['Ghi chú ' + (i + 1), text]),
    })),
]
export function accessFor(user, orders) {
  const owned = new Set(user === 'demo' ? stories.map((b) => b.id) : [])
  const pending = new Set()
  for (const order of orders) {
    if (status(order) === 'Đã hủy') continue
    const target = status(order) === pendingLabel ? pending : owned
    for (const row of order.cart) if (row.d) target.add(row.id)
  }
  for (const id of owned) pending.delete(id)
  return { owned: [...owned], pending: [...pending] }
}
