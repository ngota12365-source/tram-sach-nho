import { Pines } from './Noel'
import React, { useState } from 'react'
import {
  BookOpen,
  Heart,
  ShoppingCart,
  ChevronRight,
  Truck,
  MonitorSmartphone,
} from 'lucide-react'
import { money, books, remaining } from './data'
import { Card, Crumbs, FS, Clock } from './Store'
import { Stepper } from './ShopDialog'

export function Product({
  b,
  digital,
  open,
  owned,
  pending,
  orders,
  cart,
  setCart,
  saved,
  setSaved,
  browse,
}) {
  const [d, choose] = useState(digital),
    [qty, set] = useState(1)
  const stock = remaining(b, orders)
  const already = cart.find((row) => row.id === b.id && !row.d)?.qty || 0
  const exceeds = !d && qty + already > stock
  const liked = saved.includes(b.id),
    has = owned.includes(b.id),
    waiting = pending.includes(b.id)
  const similar = books
    .filter((x) => x !== b)
    .sort(
      (x, y) =>
        Number(y.category === b.category) - Number(x.category === b.category),
    )
    .slice(0, 5)
  function add() {
    if (exceeds) return
    const item = cart.find((row) => row.id === b.id && row.d === d)
    setCart(
      item
        ? cart.map((row) =>
            row === item
              ? { ...row, checked: true, qty: d ? 1 : qty + item.qty }
              : row,
          )
        : [...cart, { id: b.id, d, qty: d ? 1 : qty }],
    )
    open('cart')
  }
  const sample = !b.printOnly && (
    <button
      className="inline accent sample"
      onClick={() => open(has ? 'reader' : 'sample', b, d)}
    >
      <BookOpen size={18} />
      {has ? 'Đọc ngay' : 'Đọc thử'}
    </button>
  )
  const controls = !(d && (has || waiting)) && (
    <div className="buy">
      <button className="secondary accent" disabled={exceeds} onClick={add}>
        <ShoppingCart size={18} />
        Thêm vào giỏ hàng
      </button>
      <button
        className="primary"
        disabled={!d && (!stock || qty > stock)}
        onClick={() => open('buy', { id: b.id, d, qty: d ? 1 : qty })}
      >
        Mua ngay
      </button>
    </div>
  )
  return (
    <>
      <Crumbs>
        <button onClick={() => browse(b.category)}>{b.category}</button>
        <ChevronRight />
        {b.title}
      </Crumbs>
      <article className="product">
        <section className="panel showcase">
          <img className="cover" src={b.cover} alt={b.title} />
          {sample}
          {controls}
          <h3>Chính sách của Trạm Sách Nhỏ</h3>
          <button className="inline" onClick={() => open('Giao hàng')}>
            <Truck />
            Giao sách toàn quốc
            <ChevronRight />
          </button>
          <button className="inline" onClick={() => open('library')}>
            <MonitorSmartphone />
            Thư viện ebook
            <ChevronRight />
          </button>
        </section>
        <div className="panel summary">
          <div className="between">
            <h1>{b.title}</h1>
            <button
              className="accent"
              aria-label="Yêu thích"
              aria-pressed={liked}
              onClick={() =>
                setSaved(
                  liked ? saved.filter((i) => i !== b.id) : [...saved, b.id],
                )
              }
            >
              <Heart fill={liked ? 'currentColor' : 'none'} />
            </button>
          </div>
          <div className="facts">
            <span>
              Nhà xuất bản: <b>{b.fields['Nhà xuất bản']}</b>
            </span>
            <span>
              Tác giả: <b>{b.author}</b>
            </span>
            <span>
              Thể loại: <b>{b.category}</b>
            </span>
            <span>
              Hình thức:{' '}
              <b>{d ? 'Ebook' : b.fields['Hình thức'] || 'Sách giấy'}</b>
            </span>
          </div>
          <div className="price">
            <b>{money(d ? b.digital : b.price)}</b>
            {d && (
              <em>Tiết kiệm {money(b.price - b.digital)} so với sách giấy</em>
            )}
          </div>
          {b.sale && !d && (
            <div className="offer">
              <FS />
              Flash Sale
              <Clock />
            </div>
          )}
          <div className="formats">
            {(b.printOnly ? [false] : [false, true]).map((f) => (
              <button
                key={String(f)}
                aria-pressed={d === f}
                onClick={() => choose(f)}
              >
                {f ? 'Ebook' : 'Sách giấy'}
                <strong>{money(f ? b.digital : b.price)}</strong>
              </button>
            ))}
          </div>
        </div>
        <div className="panel quantity">
          {d ? (
            <div>
              {has ? (
                'Đã có trong thư viện của bạn.'
              ) : waiting ? (
                <a className="accent" href="#orders">
                  Đang chờ xử lý · Xem đơn hàng
                </a>
              ) : (
                'Ebook sẽ mở sau khi đơn hàng được xác nhận.'
              )}
            </div>
          ) : (
            <div className="stock">
              {stock > 0 && (
                <>
                  <strong>Số lượng</strong>
                  <Stepper qty={qty} change={set} max={stock} />
                </>
              )}
              <span className={stock <= 5 ? 'danger' : ''}>
                {stock ? 'Còn ' + stock + ' cuốn' : 'Hết sách giấy'}
              </span>
              {stock > 0 && exceeds && (
                <button className="accent" onClick={() => open('cart')}>
                  Đã có {already} cuốn trong giỏ. Xem giỏ hàng
                </button>
              )}
            </div>
          )}
          {controls}
        </div>
        <section className="panel related">
          <h2>
            Gợi ý sách tương tự
            <Pines />
          </h2>
          <div className="grid">
            {similar.map((x) => (
              <Card key={x.id} b={x} open={open} digital={d && !x.printOnly} />
            ))}
          </div>
        </section>
        <section className="panel specs">
          <h2>Thông tin chi tiết</h2>
          <dl>
            {[
              ['Mã SP', b.code],
              ['Thể loại', b.category],
              ['Phiên bản', d ? 'Ebook' : 'Sách giấy'],
              ...Object.entries(b.fields).map(([key, value]) => [
                d && key === 'Hình thức' ? 'Bản in tham khảo' : key,
                value,
              ]),
            ].map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          <h2>Mô tả sản phẩm</h2>
          <p>{b.description}</p>
        </section>
      </article>
    </>
  )
}
