import catalog from './catalog.json'
import { previousBooks } from './previousBooks'

export const collections = {
  'Flash Sale': [
    'VH001',
    'TN005',
    'KT003',
    'TL002',
    'TH004',
    'VH005',
    'TN002',
    'TH001',
    'KT002',
    'TL004',
  ],
  'Ưu đãi Noel': [
    'TN005',
    'VH006',
    'VH004',
    'KT003',
    'TL004',
    'VH005',
    'TL002',
    'TH004',
    'TN002',
    'KT005',
  ],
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
const printDiscounts = {
  VH001: 40, TN005: 25, KT003: 30, TL002: 20, TH004: 15,
  VH005: 35, TN002: 30, TH001: 20, KT002: 25, TL004: 10,
  VH006: 30, VH004: 40, KT005: 20,
}
export const books = catalog.map((b, index) => {
  const rank = collections['Flash Sale'].indexOf(b.code)
  const off = printDiscounts[b.code] ?? 0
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
    sold: [82, 53, 67, 46, 38, 74, 28, 58, 35, 41][rank] || 10 + index * 3,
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
