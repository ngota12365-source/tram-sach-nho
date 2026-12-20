import catalog from './catalog.json'
import { previousBooks } from './previousBooks'

// Each book belongs to at most one promotion. Values are print discounts.
const noelDiscounts = {
  TN005: 25, VH006: 30, VH004: 40, KT003: 30, TL004: 10,
  VH005: 35, TL002: 20, TH004: 15, TN002: 30, KT005: 20,
}
const flashDiscounts = {
  VH001: 40, TN003: 25, KT001: 30, TL001: 20,
  VH003: 15, TH001: 20, KT002: 25,
}
export const collections = {
  'Flash Sale': Object.keys(flashDiscounts).filter(code => !(code in noelDiscounts)),
  'Ưu đãi Noel': Object.keys(noelDiscounts),
  'Bestseller tháng': [
    'TN005',
    'VH005',
    'KT003',
    'VH003',
    'TL001',
    'TH004',
    'TN002',
    'KT002',
    'VH001',
    'TH003',
  ],
  'Xu hướng theo ngày': [
    'VH003',
    'TN001',
    'KT002',
    'TL001',
    'TH003',
    'VH002',
    'TN004',
    'KT001',
    'TL002',
    'TH006',
  ],
}
export const books = catalog.map((b, index) => {
  const rank = collections['Flash Sale'].indexOf(b.code)
  const off = noelDiscounts[b.code] ?? flashDiscounts[b.code] ?? 0
  return {
    ...b,
    off,
    listPrice: b.price,
    price: Math.round(b.price * (100 - off) / 100),
    cover: '.' + b.cover,
    author: b.fields['Tác giả'],
    stock: 5 + ((b.id * 7) % 32),
    sale: rank >= 0,
    noel: collections['Ưu đãi Noel'].includes(b.code),
    sold: [82, 53, 67, 46, 38, 58, 35][rank] || 10 + index * 3,
  }
})
// Only the order archive and existing libraries may reference discontinued titles.
export const inventory = [
  ...books,
  ...previousBooks.filter((old) => !books.some((b) => b.id === old.id)),
]
export const shippingThreshold = 200000
export const shippingFee = 25000
export const all = 'Tất cả sản phẩm'
export const money = (value) => value.toLocaleString('vi-VN') + ' đ'
export const categories = [...new Set(books.map((b) => b.category))]
export const groups = [all, ...categories]
export const categoryCovers = [
  'VH003',
  'VH001',
  'KT003',
  'TL001',
  'TN005',
  'TH004',
].map((code) => books.find((b) => b.code === code).cover)
export const clean = (value) =>
  value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replaceAll('đ', 'd')
export function selected(name = all, query = '') {
  const list =
    collections[name] instanceof Array
      ? collections[name].map((code) => books.find((b) => b.code === code))
      : books
  return list.filter(
    (b) =>
      (name !== 'Ebook' || !b.printOnly) &&
      (!categories.includes(name) || b.category === name) &&
      clean(
        [
          b.title,
          b.author,
          b.code,
          b.fields.ISBN,
          b.fields['Mã hàng'],
          b.fields['Mã sản phẩm'],
        ].join(' '),
      ).includes(clean(query.trim())),
  )
}

export function remaining(book, orders) {
  const purchased = orders
    .filter((o) => !o.cancelled)
    .flatMap((o) => o.cart)
    .reduce((n, row) => n + (!row.d && row.id === book.id ? row.qty : 0), 0)
  return Math.max(0, book.stock - purchased)
}
