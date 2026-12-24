import { ShelfCover } from './ShelfCover'
import OrderProgress from './OrderProgress'
import { LocationFields } from './LocationFields'
import { deliveryDate } from './shipping'
import { Baubles } from './Noel'
import { status, pendingLabel, shippingLabel, timing, editions } from './access'
import { previousBooks } from './previousBooks'
import { LockKeyhole, ArrowRight } from 'lucide-react'
import React, { useState } from 'react'
import {
  ReceiptText, CircleCheck, CircleX, Clock3, Truck, Wallet, CreditCard, Banknote, ShoppingCart, LockKeyholeOpen,
  UserRound,
  MapPin,
  Package,
  BookOpen,
  Heart,
  Gift,
  TicketPercent,
  KeyRound,
  LogOut,
  LayoutDashboard,
  ChevronRight,
  ChevronLeft,
  Trash2,
  Pencil,
} from 'lucide-react'
import { pages, customer, passwordRecord, matches } from './members'
import { Rewards } from './Game'
import { books, inventory, money, remaining, all } from './data'

function Access({ account, page }) {
  const { people, switchTo } = account
  const register = page === 'register'
  const [error, setError] = useState(''),
    [busy, setBusy] = useState(false)
  async function submit(e) {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.currentTarget))
    const email = data.email.trim().toLowerCase()
    const id = Object.keys(people).find(
      (k) => people[k].email.toLowerCase() === email,
    )
    setBusy(true)
    try {
      if (register) {
        if (id) return setError('Email đã được đăng ký.')
        if (data.password !== data.repeat)
          return setError('Hai mật khẩu chưa khớp.')
        const auth = await passwordRecord(data.password)
        switchTo(crypto.randomUUID(), {
          ...customer(data.name.trim(), email),
          auth,
        })
      } else {
        if (id === 'demo')
          return setError(
            'Chọn “Dùng tài khoản mẫu” bên dưới để truy cập hồ sơ này.',
          )
        if (!id || !(await matches(data.password, people[id].auth)))
          return setError('Email hoặc mật khẩu chưa đúng.')
        switchTo(id)
      }
    } catch {
      setError(
        'Không thể đăng nhập. Hãy mở bản demo bằng localhost hoặc HTTPS.',
      )
    } finally {
      setBusy(false)
    }
  }
  return (
    <section className="panel access">
      <div className="tabs">
        <a className={!register ? 'accent' : ''} href="#login">
          Đăng nhập
        </a>
        <a href="#register" className={register ? 'accent' : ''}>
          Đăng ký
        </a>
      </div>
      <p>Tài khoản demo được lưu trên trình duyệt này.</p>
      <form className="memberForm" onSubmit={submit}>
        {register && (
          <label>
            Họ và tên
            <input name="name" required pattern=".*\S.*" maxLength={60} />
          </label>
        )}
        <label>
          Email
          <input type="email" name="email" required autoComplete="email" />
        </label>
        <label>
          Mật khẩu
          <input
            name="password"
            type="password"
            required
            minLength={8}
            placeholder="Tối thiểu 8 ký tự"
            autoComplete={register ? 'new-password' : 'current-password'}
          />
        </label>
        {register && (
          <label>
            Nhập lại mật khẩu
            <input
              type="password"
              name="repeat"
              required
              autoComplete="new-password"
            />
          </label>
        )}
        {error && (
          <span className="danger" role="alert">
            {error}
          </span>
        )}
        <button className="primary" disabled={busy}>
          {register ? 'Đăng ký' : 'Đăng nhập'}
        </button>
        <button
          type="button"
          className="secondary accent"
          disabled={busy}
          onClick={() => switchTo('demo')}
        >
          Dùng tài khoản mẫu
        </button>
        <a className="secondary accent" href="#admin">Admin</a>
      </form>
      <a className="inline" href="#account">
        <ChevronLeft size={16} />
        Tiếp tục với tư cách khách
      </a>
    </section>
  )
}
function Profile({ account }) {
  const { member: m, people, id, update } = account
  const [notice, set] = useState('')
  function save(e) {
    e.preventDefault()
    const values = Object.fromEntries(new FormData(e.currentTarget))
    values.email = values.email.trim().toLowerCase()
    if (
      Object.entries(people).some(
        ([k, p]) => k !== id && p.email === values.email,
      )
    )
      return set('Email đã được dùng.')
    update(values)
    set('Đã lưu hồ sơ.')
  }
  return (
    <form className="memberForm" onSubmit={save} onChange={() => set('')}>
      <label>
        Họ và tên
        <input
          name="name"
          defaultValue={m.name}
          required
          pattern=".*\S.*"
          maxLength={60}
        />
      </label>
      <label>
        Email đăng nhập
        <input type="email" name="email" defaultValue={m.email} required />
      </label>
      <label>
        Số điện thoại
        <input
          type="tel"
          name="phone"
          defaultValue={m.phone}
          pattern="0[0-9]{9}"
          title="10 chữ số, bắt đầu bằng 0"
        />
      </label>
      <label>
        Ngày sinh
        <input
          name="birthday"
          type="date"
          max={new Date().toISOString().slice(0, 10)}
          defaultValue={m.birthday}
        />
      </label>
      <button className="primary">Lưu thay đổi</button>
      {notice && <span role="status">{notice}</span>}
    </form>
  )
}
function Password({ account }) {
  const [notice, set] = useState('')
  async function save(e) {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form))
    if (data.next !== data.repeat) return set('Hai mật khẩu mới chưa khớp.')
    if (!(await matches(data.old, account.member.auth)))
      return set('Mật khẩu hiện tại chưa đúng.')
    account.update({ auth: await passwordRecord(data.next) })
    form.reset()
    set('Đã đổi mật khẩu.')
  }
  return (
    <form className="memberForm" onSubmit={save}>
      <label>
        Mật khẩu hiện tại
        <input
          name="old"
          type="password"
          required
          autoComplete="current-password"
        />
      </label>
      <label>
        Mật khẩu mới
        <input
          name="next"
          type="password"
          required
          minLength={8}
          autoComplete="new-password"
          placeholder="Tối thiểu 8 ký tự"
        />
      </label>
      <label>
        Nhập lại mật khẩu mới
        <input
          name="repeat"
          type="password"
          required
          autoComplete="new-password"
        />
      </label>
      <button className="primary">Đổi mật khẩu</button>
      {notice && <span role="status">{notice}</span>}
    </form>
  )
}
function Addresses({ account }) {
  const {
    member: { addresses },
    update,
  } = account
  const [edit, set] = useState(null)
  const [remove, ask] = useState(null)
  const fields = [
    ['name', 'Tên người nhận'],
    ['phone', 'Số điện thoại'],
    ['location'],
    ['street', 'Địa chỉ nhận hàng'],
  ]
  function save(e) {
    e.preventDefault()
    const { primary, ...values } = Object.fromEntries(
      new FormData(e.currentTarget),
    )
    const entry = { id: edit.id || crypto.randomUUID(), ...values }
    const others = addresses.filter((a) => a.id !== edit.id)
    update({
      addresses: primary
        ? [entry, ...others]
        : edit.id
          ? addresses.map((a) => (a.id === edit.id ? entry : a))
          : [...others, entry],
    })
    set(null)
  }
  if (edit)
    return (
      <form className="memberForm" onSubmit={save}>
        {fields.map(([key, label]) => key === 'location' ? (
          <LocationFields key={key} address={edit} />
        ) : (
          <label key={key}>
            {label}
            <input
              name={key}
              defaultValue={edit[key]}
              required
              pattern={key === 'phone' ? '0[0-9]{9}' : '.*\\S.*'}
              title={key === 'phone' ? '10 chữ số, bắt đầu bằng 0' : label}
            />
          </label>
        ))}
        {addresses.length > 0 && edit.id !== addresses[0].id && (
          <label className="inline">
            <input type="checkbox" name="primary" />
            Đặt làm mặc định
          </label>
        )}
        <div className="inline">
          <button className="secondary" type="button" onClick={() => set(null)}>
            Hủy
          </button>
          <button className="primary">Lưu địa chỉ</button>
        </div>
      </form>
    )
  return (
    <>
      <button
        className="secondary accent"
        onClick={() =>
          set({ name: account.member.name, phone: account.member.phone })
        }
      >
        Thêm địa chỉ
      </button>
      {addresses.map((a, i) => (
        <div className="line address" key={a.id}>
          <div>
            <strong>{a.name}</strong> · {a.phone}
            {i === 0 && <b className="defaultLabel">Mặc định</b>}
            <p>{[a.street, a.ward, a.city].join(', ')}</p>
            {remove === a.id ? (
              <div className="inline">
                Xóa địa chỉ này?<button onClick={() => ask(null)}>Hủy</button>
                <button
                  className="danger"
                  onClick={() => {
                    update({
                      addresses: addresses.filter((x) => x.id !== a.id),
                    })
                    ask(null)
                  }}
                >
                  Xác nhận xóa
                </button>
              </div>
            ) : (
              <div className="inline">
                <button onClick={() => set(a)}>Sửa</button>
                <button onClick={() => ask(a.id)}>Xóa</button>
                {i > 0 && (
                  <button
                    onClick={() =>
                      update({
                        addresses: [
                          a,
                          ...addresses.filter((x) => x.id !== a.id),
                        ],
                      })
                    }
                  >
                    Đặt làm mặc định
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      ))}
    </>
  )
}
const orderStates = {
  '': ['Tất cả'],
  [pendingLabel]: ['Chờ xử lý', Clock3, 'pendingOrder'],
  [shippingLabel]: ['Chờ vận chuyển', Truck, 'shippingOrder'],
  'Đang xử lý': ['Đang xử lý', Clock3, 'pendingOrder'],
  'Hoàn thành': ['Hoàn thành', CircleCheck, 'doneOrder'],
  'Đã hủy': ['Đã hủy', CircleX, 'cancelledOrder'],
}

function Orders({ account, open }) {
  const [reset, setReset] = useState(null)
  const [busy, setBusy] = useState(false)
  async function resetHistory() {
    setBusy(true)
    setError('')
    try {
      await account.resetDemoOrders(reset)
      setFilter('')
      setReset(null)
    } catch {
      setError('Chưa thể đặt lại đơn hàng. Hãy kiểm tra kết nối và trạng thái đơn rồi thử lại.')
    } finally { setBusy(false) }
  }
  const {
    member: { orders, cart },
    update,
  } = account
  const [confirm, setConfirm] = useState(null),
    [filter, setFilter] = useState('')
  const [error, setError] = useState('')
  async function modify(order, patch) {
    setError('')
    if (order.key) {
      try { await account.cancelOrder(order.key) }
      catch { setError('Không thể hủy đơn. Hãy kiểm tra lại trạng thái và kết nối.') }
    } else {
      update(local => ({ orders: local.orders.map(o => o.id === order.id ? { ...o, ...patch } : o) }))
    }
    setConfirm(null)
  }
  function reorder(items) {
    const next = cart.slice()
    for (const row of items) {
      const index = next.findIndex((i) => i.id === row.id && !i.d)
      const qty = Math.min(
        (next[index]?.qty || 0) + row.qty,
        remaining(
          inventory.find((b) => b.id === row.id),
          orders,
        ),
      )
      const item = { id: row.id, qty, d: false }
      if (index === -1) next.push(item)
      else next[index] = item
    }
    update({ cart: next })
    open('cart')
  }
  const list = orders.filter(o => !filter || status(o) === filter)
  return (
    <>
      {account.id === 'demo' && <div className="demoReset">
        {reset ? <div role="group" aria-label="Xác nhận đặt lại">
          <strong>Đặt lại {reset.length} đơn của tài khoản mẫu?</strong>
          <p>Hủy đơn đang chờ xử lý và xóa lịch sử hiển thị trên trình duyệt này. Thư viện sẽ trở về các ebook mẫu. Giỏ hàng, địa chỉ và điểm thưởng được giữ nguyên.</p>
          <button className="orderAction" disabled={busy} onClick={()=>setReset(null)}>Quay lại</button>
          <button className="orderAction danger" disabled={busy} onClick={resetHistory}>{busy?'Đang đặt lại…':'Xác nhận đặt lại'}</button>
        </div> : <button className="orderAction" disabled={!orders.length || account.sync !== 'ready' || orders.some(o=>!o.key && status(o)===pendingLabel && !o.importFailed)}
          onClick={()=>{setConfirm(null);setReset(orders)}}>Đặt lại đơn hàng mẫu</button>}
      </div>}
      <div className="orderFilters" role="group" aria-label="Lọc theo trạng thái đơn hàng">
        {Object.entries(orderStates).map(([value, [label]]) => {
          const count = value ? orders.filter(o => status(o) === value).length : orders.length
          if (value === 'Đang xử lý' && !count && filter !== value) return null
          return (
            <button key={value} aria-pressed={filter === value} onClick={e => {
              setFilter(value)
              setConfirm(null)
              e.currentTarget.scrollIntoView({ block: 'nearest', inline: 'nearest' })
            }}>
              {label}{count > 0 && ' (' + count + ')'}
            </button>
          )
        })}
      </div>
      {error && <p role="alert">{error}</p>}
      {account.sync !== 'ready' && <p role="status">{account.sync === 'error' ? 'Lỗi đồng bộ. Vui lòng tải lại trang.' : 'Đang đồng bộ đơn hàng…'}</p>}
      {account.sync === 'ready' && !list.length && <div className="orderEmpty" role="status"><Package size={34}/>Chưa có đơn hàng phù hợp.</div>}
      {list.map(o => {
        const state = status(o)
        const [, Icon, tone] = orderStates[state] || orderStates[pendingLabel]
        const waiting = state === pendingLabel
        const cancelled = state === 'Đã hủy'
        const date = new Date(o.createdAt || o.id)
        const hasPaper = o.cart.some(r => !r.d)
        const hasEbook = o.cart.some(r => r.d)
        const print = o.cart.filter(r => !r.d && books.some(b => b.id === r.id && remaining(b, orders) > 0))
        const Payment = o.payment?.includes('MoMo') ? Wallet : o.payment?.includes('ATM') ? CreditCard : Banknote
        const single = o.cart.length === 1
        const readable = row => row.d && !waiting && !cancelled && inventory.find(b => b.id === row.id && b.code)
        const read = book => <button className="orderAction readNow" onClick={() => open('reader', book)}><BookOpen size={18}/>Đọc sách</button>
        return (
          <article className="history" key={o.key || o.id} aria-label={'Đơn TS' + o.id}>
            <div className="orderHead">
              <strong><ReceiptText size={19}/>TS{o.id}</strong>
              <time>{date.toLocaleDateString('vi-VN', {day:'2-digit',month:'2-digit',year:'numeric'})} · {date.toLocaleTimeString('vi-VN', {hour:'2-digit',minute:'2-digit'})}</time>
              <span role="status" className={'orderBadge ' + tone}><Icon size={16}/>{state}</span>
            </div>
            {hasPaper && !cancelled && <OrderProgress order={o}/>}
            {waiting && <p className="orderInfo" role="status">{o.key ? 'Đã gửi đơn cho quản trị viên duyệt.'
              : o.importFailed ? 'Chưa gửi được đơn cũ. Hãy tải lại trang để thử lại.' : 'Đang gửi đơn cho quản trị viên…'} {hasEbook && o.key && timing}</p>}
            {hasPaper && !cancelled && state !== 'Hoàn thành' && (
              <p className="orderInfo"><Truck size={17}/> Dự kiến nhận hàng <b>{deliveryDate(date, o.giaLai)}</b>
                {state === shippingLabel && <span>Chờ bàn giao cho đơn vị vận chuyển</span>}
              </p>
            )}
            {o.cart.map(row => {
              const b = inventory.find(book => book.id === row.id)
              const old = previousBooks.find(book => book.id === row.id)
              const price = row.unitPrice ?? (single ? (o.total + (o.discount || 0) - (o.fee || 0)) / row.qty
                : row.d ? old?.digital ?? b.digital : old?.price ?? b.price)
              const unlocked = readable(row)
              return (
                <div className="orderBook" key={b.id + String(row.d)}>
                  <ShelfCover src={b.cover} alt="" />
                  <div>
                    <strong>{b.title}</strong>
                    <small>{row.d ? 'Ebook' : 'Sách giấy'} × {row.qty}</small>
                    {row.d && <span className={unlocked ? 'available' : ''}>
                      {unlocked ? <LockKeyholeOpen size={14}/> : <LockKeyhole size={14}/>}
                      {!b.code ? 'Đã ngừng phát hành' : unlocked ? 'Đã mở khóa' : 'Chưa mở khóa'}
                    </span>}
                  </div>
                  <div className="orderPrice">
                    {Number.isFinite(price) && <b>{money(row.qty * price)}</b>}
                    {!single && unlocked && read(unlocked)}
                  </div>
                </div>
              )
            })}
            <div className="orderSummary">
              <div className="orderPayment">
                <Payment size={20}/>
                <div>{o.payment || 'Đơn mô phỏng'}
                  {(hasPaper || !!o.discount) && <small>{[hasPaper && 'Phí giao hàng ' + money(o.fee || 0), !!o.discount && 'Giảm ' + money(o.discount)].filter(Boolean).join(' · ')}</small>}
                </div>
              </div>
              <div className="orderTotal">Tổng tiền<b>{money(o.total)}</b></div>
              {single && readable(o.cart[0]) && read(readable(o.cart[0]))}
              {(waiting || (state === 'Đang xử lý' && !hasEbook)) && (
                <button className="orderAction danger" disabled={waiting && !o.key && !o.importFailed} onClick={() => setConfirm(o.id)}>Hủy đơn</button>
              )}
              {account.id === 'demo' && state === shippingLabel && <button className="orderAction readNow"
                onClick={()=>update(local=>({receivedOrders:[...(local.receivedOrders || []),o.id]}))}>Đã nhận hàng</button>}
              {state === 'Đang xử lý' && <button className="orderAction" onClick={() => modify(o, { status: 'Hoàn thành' })}>Đã nhận hàng</button>}
              {(cancelled || state === 'Hoàn thành') && print.length > 0 && (
                <button className="orderAction" onClick={() => reorder(print)}><ShoppingCart size={18}/>{hasEbook ? 'Mua lại sách giấy' : 'Mua lại'}</button>
              )}
            </div>
            {(waiting || state === 'Đang xử lý') && confirm === o.id && (
              <div className="prompt">
                Hủy đơn TS{o.id}?
                <div>
                  <button onClick={() => setConfirm(null)}>Quay lại</button>
                  <button className="primary" onClick={() => modify(o, { cancelled: true })}>Xác nhận hủy</button>
                </div>
              </div>
            )}
          </article>
        )
      })}
    </>
  )
}

function Shelf({ library, owned, pending, account, open, browse }) {
  if (library)
    return (
      <>
        {pending.length > 0 && (
          <div className="waitNotice">
            <a href="#orders">
              <LockKeyhole size={17} />
              {pendingLabel}
              <ArrowRight size={18} />
            </a>
            <p>
              {pending
                .map((id) => editions.find((b) => b.id === id)?.title)
                .join(' · ')}
            </p>
            <small>{timing}</small>
          </div>
        )}
        {owned.length > 0 ? (
          <div className="bookcase">
            {owned.map((id) => {
              const b = editions.find((book) => book.id === id)
              if (!b) return null
              const savedPage = account.member.progress[id]
              const current =
                savedPage == null
                  ? null
                  : Math.min(savedPage, b.pages.length - 1)
              return (
                <a key={id} href={'#read=' + id}>
                  <ShelfCover src={b.cover} alt="" />
                  <strong>{b.title}</strong>
                  <small>{b.type}</small>
                  <progress
                    max={b.pages.length}
                    value={current == null ? 0 : current + 1}
                  />
                  <span>
                    {current == null
                      ? 'Đọc ngay'
                      : 'Đọc tiếp · ' + (current + 1) + '/' + b.pages.length}
                    <ChevronRight size={16} />
                  </span>
                </a>
              )
            })}
          </div>
        ) : (
          <div className="empty">
            <p>Chưa có ebook nào được mở khóa.</p>
            <button className="primary" onClick={() => browse('Ebook')}>
              Khám phá ebook
            </button>
          </div>
        )}
      </>
    )
  const { saved } = account.member
  const list = saved.map((id) => books.find((b) => b.id === id)).filter(Boolean)
  return list.length ? (
    list.map((b) => (
      <div className="line shelf" key={b.id}>
        <ShelfCover src={b.cover} alt="" />
        <div>
          <strong>{b.title}</strong>
          <small>{b.author}</small>
        </div>
        <button className="accent" onClick={() => open('book', b)}>
          Xem sách
        </button>
        <button
          aria-label={'Bỏ thích ' + b.title}
          onClick={() =>
            account.update({ saved: saved.filter((id) => id !== b.id) })
          }
        >
          <Trash2 size={18} />
        </button>
      </div>
    ))
  ) : (
    <div className="empty">
      <p>Chưa có sách yêu thích.</p>
      <button className="primary" onClick={() => browse(all)}>
        Khám phá sách
      </button>
    </div>
  )
}
function Vouchers({ account, setCoupon, open }) {
  const { codes, member } = account
  const vouchers = member.ledger.filter((e) => e.code)
  return (
    <>
      {vouchers.length === 0 && (
        <p>
          Chưa có mã giảm giá.{' '}
          <a className="accent" href="#rewards">
            Đổi điểm lấy mã
          </a>
        </p>
      )}
      {vouchers.map((v) => (
        <div className="line" key={v.code}>
          <TicketPercent className="accent" />
          <div>
            <strong>{v.code}</strong>
            <small>
              Giảm {money(v.value)} cho đơn từ {money(v.value)}
            </small>
          </div>
          {codes.includes(v) ? (
            <button
              className="accent"
              onClick={() => {
                setCoupon(v.code)
                open('cart')
              }}
            >
              Dùng ngay
            </button>
          ) : (
            <small>Đã dùng</small>
          )}
        </div>
      ))}
    </>
  )
}
const menu = [
  ['account', LayoutDashboard],
  ['profile', UserRound],
  ['addresses', MapPin],
  ['orders', Package],
  ['library', BookOpen],
  ['likes', Heart],
  ['rewards', Gift],
  ['vouchers', TicketPercent],
  ['password', KeyRound],
]
export function AccountPage(props) {
  const { account, page, open } = props
  const { member: m, points, codes, id } = account
  const guest = id === 'guest'
  if (page === 'login' || page === 'register') return <Access {...props} />
  const tabs = menu.filter(
    ([key]) =>
      !(guest && ['addresses', 'profile'].includes(key)) &&
      (key !== 'password' || m.auth),
  )
  const active = tabs.some(([key]) => key === page) ? page : 'account'
  return (
    <div className="members">
      <aside className="panel">
        <div className="identity">
          <span>
            {(m.name || 'K').split(' ').filter(Boolean).slice(-1)[0][0]}
          </span>
          <div>
            <b>{m.name || 'Khách'}</b>
            <small>
              {guest
                ? 'Chưa đăng nhập'
                : id === 'demo'
                  ? 'Tài khoản mẫu'
                  : 'Thành viên'}
            </small>
          </div>
        </div>
        <div className="compactAccount">
          <select
            aria-label="Chuyên mục tài khoản"
            value={active}
            onChange={(e) => (location.hash = e.target.value)}
          >
            {tabs.map(([key]) => (
              <option key={key} value={key}>
                {pages[key]}
              </option>
            ))}
          </select>
          {guest ? (
            <a href="#login">Đăng nhập</a>
          ) : (
            <button onClick={() => account.switchTo('guest')}>Đăng xuất</button>
          )}
        </div>
        <nav>
          {tabs.map(([key, Icon]) => (
            <a
              key={key}
              href={'#' + key}
              aria-current={active === key ? 'page' : undefined}
            >
              <Icon size={18} />
              {pages[key]}
            </a>
          ))}
          {guest ? (
            <a href="#login">
              <UserRound size={18} />
              Đăng nhập
            </a>
          ) : (
            <button onClick={() => account.switchTo('guest')}>
              <LogOut size={18} />
              Đăng xuất
            </button>
          )}
        </nav>
      </aside>
      <div className={active === 'orders' ? 'memberBody orderPage' : 'panel memberBody'}>
        <h1>
          {active === 'orders' ? <><Package/>Đơn hàng của tôi</> : pages[active]}
          <Baubles />
        </h1>
        {active === 'account' && (
          <>
            {guest ? (
              <div className="prompt">
                Bạn đang dùng hồ sơ khách riêng trên trình duyệt này.
                <div>
                  <a href="#register">Đăng ký</a>
                  <a className="primary" href="#login">
                    Đăng nhập
                  </a>
                </div>
              </div>
            ) : (
              <div className="line">
                <div>
                  <strong>{m.name}</strong>
                  <small>
                    {m.email} {m.phone && ' · ' + m.phone}
                  </small>
                </div>
                <a href="#profile" className="inline accent">
                  <Pencil size={16} />
                  Sửa
                </a>
              </div>
            )}
            <div className="stats">
              {[
                ['rewards', points, 'Điểm thưởng'],
                ['vouchers', codes.length, 'Mã giảm giá'],
                ['orders', m.orders.length, 'Đơn hàng'],
                ['library', props.owned.length, 'Ebook'],
              ].map(([key, n, title]) => (
                <a key={key} href={'#' + key}>
                  <strong>{n}</strong>
                  {title}
                </a>
              ))}
            </div>
            <a className="gameLink" href="#game">
              <img src="./penguin.webp" alt="" />
              <div>
                <b>Lật thẻ Noel</b>
                <small>Ghép 6 cặp, nhận 50 điểm</small>
              </div>
              <ChevronRight />
            </a>
            <h3>Đơn hàng gần nhất</h3>
            {m.orders.length ? (
              <button className="line" onClick={() => open('Đơn hàng')}>
                <ShelfCover
                  src={
                    inventory.find((b) => b.id === m.orders[0].cart[0].id).cover
                  }
                  alt=""
                />
                <div>
                  <strong>TS{m.orders[0].id}</strong>
                  <small>
                    {new Date(
                      m.orders[0].createdAt || m.orders[0].id,
                    ).toLocaleDateString('vi-VN')}{' '}
                    · {money(m.orders[0].total)} · {status(m.orders[0])}
                  </small>
                </div>
                <ChevronRight />
              </button>
            ) : (
              <p>Chưa có đơn hàng.</p>
            )}
            {id === 'demo' && (
              <p>
                Bạn có thể{' '}
                <a className="accent" href="#register">
                  đăng ký tài khoản riêng
                </a>{' '}
                hoặc{' '}
                <a className="accent" href="#login">
                  đổi tài khoản
                </a>
                .
              </p>
            )}
          </>
        )}
        {active === 'addresses' && <Addresses {...props} />}
        {active === 'profile' && <Profile {...props} />}
        {active === 'password' && <Password {...props} />}
        {active === 'orders' && <Orders {...props} />}
        {['library', 'likes'].includes(active) && (
          <Shelf library={active === 'library'} {...props} />
        )}
        {active === 'rewards' && <Rewards {...props} />}
        {active === 'vouchers' && <Vouchers {...props} />}
      </div>
    </div>
  )
}
