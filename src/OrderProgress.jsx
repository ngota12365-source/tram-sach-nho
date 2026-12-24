import React from 'react'
import { Clock3, Truck, CircleCheck, BookOpen, Check } from 'lucide-react'
import { status, pendingLabel, shippingLabel } from './access'

export default function OrderProgress({ order }) {
  const state = status(order)
  if (state === 'Đã hủy') return <p className="danger">Đơn hàng đã hủy</p>
  const paper = order.cart.some(row => !row.d)
  const steps = paper
    ? [[Clock3, pendingLabel], [Truck, 'Chờ vận chuyển'], [CircleCheck, 'Giao hàng hoàn tất']]
    : [[Clock3, pendingLabel], [BookOpen, 'Ebook đã mở khóa']]
  const current = state === 'Hoàn thành' ? steps.length - 1
    : paper && [shippingLabel, 'Đang xử lý'].includes(state) ? 1 : 0
  return <ol className="orderSteps" aria-label="Tiến trình đơn hàng" aria-live="polite">
    {steps.map(([Icon, label], i) => {
      const Symbol = i < current ? Check : Icon
      return <li key={label} aria-current={i === current ? 'step' : undefined}
        className={i < current || state === 'Hoàn thành' ? 'reached' : ''}>
        <span><Symbol size={20} aria-hidden="true"/></span>{label}
      </li>
    })}
  </ol>
}
