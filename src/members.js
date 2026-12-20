import { useState, useEffect, useRef } from 'react'
import { pendingLabel, shippingLabel, status } from './access'

const storageKey = 'tram.customers.v1'
function read(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback
  } catch {
    return fallback
  }
}

export function customer(name = '', email = '') {
  return {
    name,
    email,
    phone: '',
    birthday: '',
    addresses: [],
    orders: [],
    cart: [],
    progress: {},
    saved: [],
    ledger: [],
  }
}
function initial() {
  const previous = read(storageKey, null)
  if (previous) return previous
  const demo = customer('Nguyễn Minh Anh', 'minhanh@example.com')
  const ebook = {
    id: Date.now() - 86400000 * 3,
    cart: [{ id: 1019, d: true, qty: 1 }],
    payment: 'Ví MoMo',
    total: 39000,
    fee: 0,
    discount: 0,
    status: 'Hoàn thành',
  }
  Object.assign(demo, {
    phone: '0900000000',
    birthday: '2001-05-20',
    addresses: [
      {
        id: 'home',
        name: demo.name,
        phone: '0900000000',
        street: '12 Nguyễn Huệ',
        ward: 'Quy Nhơn',
        city: 'Gia Lai',
      },
    ],
    saved: read('tram.likes', [2, 1023]),
    orders: read('tram.orders', [ebook]),
    cart: read('tram.cart', []),
    progress: read('tram.pages', { 1019: 1 }),
  })
  if (
    demo.cart.some((row) => row.d && row.id === 1019) &&
    demo.orders[0] === ebook
  )
    demo.orders = []
  return { active: 'demo', people: { guest: customer(), demo } }
}

export function useMembers() {
  const [db, save] = useState(initial)
  const [failed, setFailed] = useState(false)
  const received = useRef(null)
  useEffect(() => {
    function sync(event) {
      if (event.key !== storageKey || !event.newValue) return
      const next = read(storageKey, null)
      if (!next?.people?.[next.active]) return
      received.current = next
      save(next)
    }
    window.addEventListener('storage', sync)
    return () => window.removeEventListener('storage', sync)
  }, [])
  useEffect(() => {
    if (db === received.current) return
    try {
      localStorage.setItem(storageKey, JSON.stringify(db))
      setFailed(false)
    } catch {
      setFailed(true)
    }
  }, [db])
  const id = db.active
  const member = db.people[id]
  function approveOrder(owner, orderId) {
    save(prev => {
      const customer = prev.people[owner]
      if (!customer) return prev
      const order = customer.orders.find(o => o.id === orderId)
      if (!order || status(order) !== pendingLabel) return prev
      const next = order.cart.some(row => !row.d) ? shippingLabel : 'Hoàn thành'
      const orders = customer.orders.map(o => o === order ? { ...o, status: next } : o)
      return { ...prev, people: { ...prev.people, [owner]: { ...customer, orders } } }
    })
  }
  function update(patch) {
    save((prev) => {
      const old = prev.people[id]
      const next = typeof patch === 'function' ? patch(old) : patch
      return { ...prev, people: { ...prev.people, [id]: { ...old, ...next } } }
    })
  }
  function switchTo(key, newMember) {
    save((prev) => ({
      active: key,
      people: newMember ? { ...prev.people, [key]: newMember } : prev.people,
    }))
  }
  function setter(field) {
    return (value) =>
      update((old) => ({
        [field]: typeof value === 'function' ? value(old[field]) : value,
      }))
  }
  const points = member.ledger.reduce((n, e) => n + e.delta, 0)
  const codes = member.ledger.filter(
    (e) =>
      e.code && !member.orders.some((o) => o.coupon === e.code && !o.cancelled),
  )
  return {
    member,
    id,
    people: db.people,
    approveOrder,
    update,
    switchTo,
    points,
    codes,
    failed,
    setCart: setter('cart'),
    setSaved: setter('saved'),
    setOrders: setter('orders'),
    setProgress: setter('progress'),
  }
}

export async function passwordRecord(
  password,
  salt = crypto.getRandomValues(new Uint8Array(16)),
) {
  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(password),
    'PBKDF2',
    false,
    ['deriveBits'],
  )
  const bytes = await crypto.subtle.deriveBits(
    {
      name: 'PBKDF2',
      hash: 'SHA-256',
      salt: new Uint8Array(salt),
      iterations: 600000,
    },
    key,
    256,
  )
  return {
    salt: Array.from(salt),
    value: btoa(String.fromCharCode(...new Uint8Array(bytes))),
  }
}

export async function matches(password, record) {
  if (!record) return false
  return (await passwordRecord(password, record.salt)).value === record.value
}
export const pages = {
  account: 'Tài khoản của tôi',
  profile: 'Hồ sơ cá nhân',
  addresses: 'Sổ địa chỉ',
  orders: 'Đơn hàng',
  library: 'Thư viện ebook',
  likes: 'Sách yêu thích',
  rewards: 'Điểm thưởng & đổi quà',
  vouchers: 'Ví ưu đãi',
  password: 'Đổi mật khẩu',
  login: 'Đăng nhập',
  register: 'Đăng ký',
  game: 'Lật thẻ Noel',
}
