import { pendingLabel, timing } from './access'
import { PaymentQR } from './PaymentQR'
import React, { useState } from 'react'
import {
  BookOpen,
  ShoppingBag,
  ChevronLeft,
  TicketPercent,
  Truck,
  Trash2,
  Gift,
  Wallet,
  CreditCard,
  Banknote,
} from 'lucide-react'
import { inventory, money, all, remaining } from './data'
import { deliveryDate, deliveryFee, isGiaLai, shippingThreshold, giaLaiFee, standardFee } from './shipping'
import { Stepper } from './ShopDialog'

const find = (id) => inventory.find((b) => b.id === id)
const price = (item) => (item.d ? find(item.id).digital : find(item.id).price)
const keyOf = (item) => item.id + (item.d ? '-ebook' : '-print')
const count = (items) => items.reduce((n, i) => n + i.qty, 0)
const format = (item) => (item.d ? 'Ebook' : 'Sách giấy')
const checked = (item) => item.checked !== false

function Voucher({ coupon, setCoupon, sum, codes }) {
  const [input, setInput] = useState(''),
    [error, setError] = useState('')
  const eligible = sum >= 100000
  function apply() {
    const reward = codes.find((e) => e.code === input.trim().toUpperCase())
    if (reward) {
      if (sum < reward.value)
        return setError('Đơn hàng chưa đủ ' + money(reward.value))
      setCoupon(reward.code)
      setError('')
      return
    }
    if (input.trim().toUpperCase() !== 'NOEL10')
      return setError('Mã giảm giá không hợp lệ.')
    if (!eligible) return setError('Đơn hàng chưa đạt 100.000 đ.')
    setCoupon('NOEL10')
    setError('')
  }
  return (
    <section className="panel voucher">
      <h2>
        <TicketPercent /> Khuyến mãi
      </h2>
      {codes.map((e) => (
        <div className="ticket" key={e.code}>
          <div>
            <Gift />
            Quà tặng
          </div>
          <div>
            <strong>Giảm {money(e.value)}</strong>
            <small>Đơn từ {money(e.value)}</small>
            <div className="between">
              <span>{e.code}</span>
              <button
                type="button"
                disabled={coupon !== e.code && sum < e.value}
                onClick={() => {
                  setCoupon(coupon === e.code ? '' : e.code)
                  setError('')
                }}
              >
                {coupon === e.code ? 'Bỏ chọn' : 'Áp dụng'}
              </button>
            </div>
          </div>
        </div>
      ))}
      <div className="ticket">
        <div>
          <Gift />
          <b>NOEL10</b>
        </div>
        <div>
          <strong>Giảm 10.000 đ</strong>
          <small>Cho đơn hàng từ 100.000 đ</small>
          <div className="between">
            <span>
              {eligible ? 'Đủ điều kiện' : 'Mua thêm ' + money(100000 - sum)}
            </span>
            <button
              type="button"
              onClick={() => {
                setError('')
                setCoupon(coupon === 'NOEL10' ? '' : 'NOEL10')
              }}
              disabled={coupon !== 'NOEL10' && !eligible}
            >
              {coupon === 'NOEL10' ? 'Bỏ chọn' : 'Áp dụng'}
            </button>
          </div>
        </div>
      </div>
      {!coupon && (
        <div className="code">
          <input
            value={input}
            aria-label="Mã giảm giá"
            placeholder="Nhập mã giảm giá"
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault()
                apply()
              }
            }}
            onChange={(e) => {
              setInput(e.target.value)
              setError('')
            }}
          />
          <button type="button" onClick={apply}>
            Áp dụng
          </button>
        </div>
      )}
      {error && (
        <small role="alert" className="danger">
          {error}
        </small>
      )}
    </section>
  )
}

function Lines({ cart, setCart, orders, open, readonly = false }) {
  function update(row, values) {
    setCart(cart.map((i) => (i === row ? { ...row, ...values } : i)))
  }
  return (
    <div className={'lines ' + (readonly ? 'review' : '')}>
      {!readonly && (
        <div className="panel rowhead">
          <label>
            <input
              type="checkbox"
              checked={cart.every(checked)}
              onChange={(e) =>
                setCart(cart.map((i) => ({ ...i, checked: e.target.checked })))
              }
            />
            Chọn tất cả ({count(cart)} sản phẩm)
          </label>
          <span>Số lượng</span>
          <span>Thành tiền</span>
        </div>
      )}
      <div className="panel">
        {cart.map((item) => {
          const b = find(item.id),
            stock = remaining(b, orders)
          return (
            <div className="cartrow" key={keyOf(item)}>
              {!readonly && (
                <input
                  aria-label={'Chọn ' + b.title + ' ' + format(item)}
                  type="checkbox"
                  checked={checked(item)}
                  onChange={(e) => update(item, { checked: e.target.checked })}
                />
              )}
              <button
                type="button"
                className="rowbook"
                disabled={!b.code}
                onClick={() => open('book', b, item.d)}
              >
                <img src={b.cover} alt="" />
                <span>
                  {b.title}
                  <small>
                    {format(item)}
                    {!b.code && ' · Đã ngừng bán'}
                  </small>
                  <span>
                    <b>{money(price(item))}</b>{' '}
                    {!item.d && b.off > 0 && <del>{money(b.listPrice)}</del>}
                  </span>
                </span>
              </button>
              <div className="rowqty">
                {readonly || item.d ? (
                  <span>{item.qty}</span>
                ) : stock ? (
                  <Stepper
                    max={stock}
                    qty={item.qty}
                    change={(qty) =>
                      update(item, { qty: Math.min(qty, stock) })
                    }
                  />
                ) : null}
                {!readonly && !item.d && (
                  <small className={item.qty > stock ? 'danger' : ''}>
                    {stock ? 'Còn ' + stock + ' cuốn' : 'Hết sách giấy'}
                  </small>
                )}
              </div>
              <b className="accent">{money(price(item) * item.qty)}</b>
              {!readonly && (
                <button
                  className="remove"
                  aria-label={'Xóa ' + b.title + ' ' + format(item)}
                  onClick={() => setCart(cart.filter((i) => i !== item))}
                >
                  <Trash2 size={19} />
                </button>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
function Delivery({ print, ebooks, fee, member, total, orderId, city, setCity, giaLai }) {
  const [method, setMethod] = useState(ebooks ? 0 : 2)
  const [address, selectAddress] = useState(0)
  const destination = print ? member.addresses[address] : null
  return (
    <>
      {ebooks && (
        <div className="notice">
          <BookOpen size={20} />
          {timing} Ebook chỉ mở sau khi đơn được xác nhận.
        </div>
      )}
      <section className="panel contact">
        <h2>{print ? 'Địa chỉ giao hàng' : 'Thông tin người mua'}</h2>
        {print && member.addresses.length > 0 && (
          <label>
            Địa chỉ đã lưu
            <select
              value={address}
              onChange={e => {
                const index = Number(e.target.value)
                selectAddress(index)
                setCity(member.addresses[index]?.city || '')
              }}
            >
              {member.addresses.map((a, i) => (
                <option key={a.id} value={i}>
                  {a.name} · {a.street}, {a.city}
                </option>
              ))}
              <option value="-1">Nhập địa chỉ khác</option>
            </select>
          </label>
        )}
        <label>
          {print ? 'Họ và tên người nhận' : 'Họ và tên'}
          <input
            key={address}
            name="buyer" maxLength={100}
            defaultValue={destination?.name || member.name}
            autoComplete="name"
            required
            pattern=".*\S.*"
            placeholder="Nhập họ và tên"
          />
        </label>
        <label>
          Email
          <input
            type="email"
            defaultValue={member.email}
            autoComplete="email"
            placeholder="Nhập email"
            required
          />
        </label>
        {print && (
          <>
            <label>
              Số điện thoại
              <input
                type="tel"
                pattern="0[0-9]{9}"
                title="Số điện thoại gồm 10 chữ số bắt đầu bằng 0"
                key={address}
                defaultValue={destination?.phone || member.phone}
                autoComplete="tel"
                required
                placeholder="Nhập số điện thoại (10 chữ số)"
              />
            </label>
            <label>
              Tỉnh/Thành phố
              <input
                key={address}
                name="province"
                value={city}
                onChange={e => setCity(e.target.value)}
                autoComplete="address-level1"
                required
                pattern=".*\S.*"
                placeholder="Nhập tỉnh/thành phố"
              />
            </label>
            <label>
              Phường/Xã
              <input
                key={address}
                defaultValue={destination?.ward || ''}
                autoComplete="address-level2"
                required
                pattern=".*\S.*"
                placeholder="Nhập phường/xã"
              />
            </label>
            <label>
              Địa chỉ nhận hàng
              <input
                key={address}
                defaultValue={destination?.street || ''}
                autoComplete="street-address"
                required
                pattern=".*\S.*"
                placeholder="Số nhà, tên đường, tòa nhà…"
              />
            </label>
          </>
        )}
      </section>
      {print && (
        <section className="panel">
          <h2>Phương thức vận chuyển</h2>
          <label className="choice">
            <input type="radio" defaultChecked name="shipping" />
            <Truck />
            {giaLai ? 'Giao trong ngày tại Gia Lai' : 'Giao hàng tiêu chuẩn'} <b>{fee ? money(fee) : 'Miễn phí'}</b>
          </label>
          <p className="shippingHint" aria-live="polite">
            {city.trim() ? <span>Dự kiến nhận hàng: <b>{deliveryDate(Date.now(), giaLai)}</b>{!giaLai && ' (sau 3 ngày)'}</span>
              : <span>Nhập tỉnh/thành phố để cập nhật phí và ngày nhận hàng. Gia Lai giao trong ngày, các tỉnh khác sau 3 ngày.</span>}
          </p>
        </section>
      )}
      <section className="panel">
        <h2>Phương thức thanh toán</h2>
        {[
          [Wallet, 'Ví MoMo'],
          [CreditCard, 'Thẻ ATM / Internet Banking'],
          ...(!ebooks
            ? [[Banknote, 'Thanh toán bằng tiền mặt khi nhận hàng']]
            : []),
        ].map(([Icon, title], i) => (
          <label key={title} className="choice">
            <input
              type="radio"
              name="payment"
              value={title}
              checked={method === i}
              onChange={() => setMethod(i)}
            />
            <Icon />
            {title}
          </label>
        ))}
        {method < 2 && total > 0 && (
          <PaymentQR
            key={method + '-' + total + '-' + orderId}
            method={method === 0 ? 'momo' : 'atm'}
            total={total}
            orderId={orderId}
          />
        )}
      </section>
    </>
  )
}

export function OrderPage({
  page,
  cart,
  setCart,
  orders,
  params,
  open,
  browse,
  coupon,
  setCoupon,
  owned,
  pending,
  account,
}) {
  const [orderId] = useState(() => Date.now())
  const checkout = page === 'checkout'
  const direct = checkout && params.has('buy')
  const book = direct && find(Number(params.get('buy')))
  const [buyCode, setBuyCode] = useState('')
  const items = direct
    ? book
      ? [
          {
            id: book.id,
            d: params.get('format') === 'ebook',
            qty: Number(params.get('qty')),
          },
        ]
      : []
    : cart.filter(checked)
  const bad = items.some((row) => {
    const b = find(row.id)
    return (
      !b?.code ||
      !Number.isInteger(row.qty) ||
      row.qty < 1 ||
      (row.d
        ? row.qty !== 1 ||
          b.printOnly ||
          owned.includes(row.id) ||
          pending.includes(row.id)
        : row.qty > remaining(b, orders))
    )
  })
  const sum = items.reduce((n, row) => n + row.qty * price(row), 0)
  const print = items.some((i) => !i.d),
    ebooks = items.some((i) => i.d)
  const [city, setCity] = useState(() => account.member.addresses[0]?.city || '')
  const giaLai = isGiaLai(city)
  const fee = deliveryFee(sum, print, giaLai)
  const code = direct ? buyCode : coupon
  const value = account.codes.find((e) => e.code === code)?.value
  const discount =
    code === 'NOEL10' && sum >= 100000
      ? 10000
      : value && sum >= value
        ? value
        : 0
  const total = sum + fee - discount
  const voucher = (
    <Voucher
      codes={account.codes}
      coupon={direct ? buyCode : coupon}
      setCoupon={direct ? setBuyCode : setCoupon}
      sum={sum}
    />
  )
  const summary = (
    <div className="amounts" aria-live="polite">
      <div>
        Thành tiền<span>{money(sum)}</span>
      </div>
      {print && (
        <div>
          Phí vận chuyển{!city.trim() && fee > 0 && ' (tạm tính)'}<span>{fee ? money(fee) : 'Miễn phí'}</span>
        </div>
      )}
      {discount > 0 && (
        <div className="accent">
          Mã {code}
          <span>−{money(discount)}</span>
        </div>
      )}
      <div>
        <strong>Tổng số tiền</strong>
        <b className="accent">{money(total)}</b>
      </div>
    </div>
  )
  const back = () =>
    direct && book ? open('book', book, items[0].d) : open('cart')
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')
  async function place(e) {
    e.preventDefault()
    if (bad || !items.length || sending || account.sync !== 'ready') return
    const form = new FormData(e.currentTarget)
    const payment = form.get('payment')
    setSending(true)
    setError('')
    try {
      await account.submitOrder({
        id: orderId,
        createdAt: Date.now(),
        ...(print ? { giaLai } : {}),
        status: pendingLabel,
        cart: items.map((row) => ({ id: row.id, qty: row.qty, d: !!row.d, unitPrice: price(row) })),
        total,
        fee,
        discount,
        payment,
        coupon: discount ? code : null,
      }, form.get('buyer')?.trim() || account.member.name)
    } catch {
      setError('Chưa gửi được đơn. Hãy kiểm tra kết nối và thử lại.')
      setSending(false)
      return
    }
    if (direct && discount && coupon === code) setCoupon('')
    if (!direct) {
      setCart(cart.filter((i) => !checked(i)))
      setCoupon('')
    } else if (ebooks) {
      setCart(cart.filter((row) => !row.d || row.id !== book.id))
    }
    open('success')
  }
  const title = (
    <h1>
      Giỏ hàng <span>({count(cart)} sản phẩm)</span>
    </h1>
  )
  if (checkout && (!items.length || bad))
    return (
      <section className="panel empty">
        <p>Vui lòng kiểm tra lại sản phẩm và số lượng trước khi thanh toán.</p>
        <button className="primary" onClick={back}>
          Quay lại
        </button>
      </section>
    )
  if (!checkout)
    return (
      <div className="basket">
        {title}
        {!cart.length ? (
          <div className="empty panel">
            <ShoppingBag size={74} />
            <p>Chưa có sản phẩm trong giỏ hàng của bạn.</p>
            <button className="primary" onClick={() => browse(all)}>
              Mua sắm ngay
            </button>
          </div>
        ) : (
          <div className="cartlayout">
            <div>
              <Lines {...{ cart, setCart, orders, open }} />
              <button className="inline keep" onClick={() => browse(all)}>
                <ChevronLeft size={18} />
                Tiếp tục mua sắm
              </button>
            </div>
            <aside>
              {voucher}
              {print && (
                <div className="shippingHint">
                  <Truck size={20} />
                  <span>Gia Lai {money(giaLaiFee)}, tỉnh khác {money(standardFee)}. Miễn phí từ {money(shippingThreshold)}.</span>
                </div>
              )}
              <div className="panel totals">
                {summary}
                {bad && (
                  <p className="danger">
                    Vui lòng kiểm tra số lượng và bỏ chọn sách đã ngừng bán.
                  </p>
                )}
                <button
                  className="primary"
                  disabled={bad || !items.length}
                  onClick={() => open('checkout')}
                >
                  Thanh toán
                </button>
              </div>
            </aside>
          </div>
        )}
      </div>
    )
  return (
    <form className="payment" onSubmit={place}>
      <div className="payheading">
        <button type="button" className="inline" onClick={back}>
          <ChevronLeft size={17} />
          {direct ? 'Quay lại sản phẩm' : 'Giỏ hàng'}
        </button>
        <h1>Thanh toán</h1>
      </div>
      <Delivery
        member={account.member}
        {...{ print, ebooks, fee, total, orderId, city, setCity, giaLai }}
      />
      {voucher}
      <section className="panel">
        <h2>Kiểm tra đơn hàng ({count(items)} sản phẩm)</h2>
        <Lines cart={items} readonly {...{ orders, open }} />
        {summary}
      </section>
      <div className="confirm">
        <div className="wrap">
          <small>
            {error || (account.sync === 'ready' ? 'Đơn hàng sẽ ở trạng thái chờ xử lý sau khi xác nhận.'
              : account.sync === 'error' ? 'Không thể kết nối Firebase. Vui lòng tải lại trang.'
              : 'Đang kết nối với cửa hàng…')}
          </small>
          <div>
            Tổng số tiền<b>{money(total)}</b>
          </div>
          <button className="primary" disabled={sending || account.sync !== 'ready'}>{sending ? 'Đang gửi đơn…' : 'Xác nhận đặt hàng'}</button>
        </div>
      </div>
    </form>
  )
}
