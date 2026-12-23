import { ShelfCover } from './ShelfCover'
import React, { createContext, useContext, useEffect, useRef, useState } from 'react'
import { CheckCircle2, Headset, MessageCircle, Phone, ShoppingCart, X } from 'lucide-react'
import { money, remaining } from './data'

const Add = createContext(null)

export function BookPrice({ b, digital, compare }) {
  return (
    <span className="price">
      <b>{money(digital ? b.digital : b.price)}</b>
      {!digital && b.off > 0 && <>
        <em>{b.noel && 'Noel '}−{b.off}%</em><del>{money(b.listPrice)}</del>
      </>}
      {compare && digital && b.price > b.digital &&
        <em>Tiết kiệm {money(b.price - b.digital)} so với sách giấy</em>}
    </span>
  )
}

function Contact() {
  const [expanded, toggle] = useState(false)
  const box = useRef(null)
  useEffect(() => {
    if (!expanded) return
    const hide = e => {
      if (e.key === 'Escape' || (e.type === 'pointerdown' && !box.current.contains(e.target))) toggle(false)
    }
    document.addEventListener('pointerdown', hide)
    document.addEventListener('keydown', hide)
    return () => {
      document.removeEventListener('pointerdown', hide)
      document.removeEventListener('keydown', hide)
    }
  }, [expanded])
  return (
    <div className="contactFloat" ref={box}>
      {expanded && <nav aria-label="Liên hệ cửa hàng">
        <a href="https://zalo.me/0333182202" target="_blank" rel="noreferrer" onClick={() => toggle(false)}>
          <MessageCircle /> Nhắn tin Zalo
        </a>
        <a href="tel:18009050" onClick={() => toggle(false)}><Phone /> Hotline 1800 9050</a>
      </nav>}
      <button aria-label="Liên hệ" title="Liên hệ" aria-expanded={expanded} onClick={() => toggle(!expanded)}>
        {expanded ? <X /> : <Headset />}
      </button>
    </div>
  )
}

function animateBook(book, source) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const target = document.querySelector('.actions [aria-label="Giỏ hàng"]')
  if (!target) return
  const end = target.getBoundingClientRect()
  const icon = new Image()
  icon.src = book.cover
  icon.className = 'flyingBook'
  icon.alt = ''
  document.body.append(icon)
  const from = source.left + source.width / 2 - 18
  const to = end.y < 0 ? innerWidth / 2 - 18 : end.left + end.width / 2 - 18
  const y = end.y < 0 ? 18 : end.top
  const motion = icon.animate([
    {transform: 'translate(' + from + 'px,' + source.y + 'px) scale(.6)'},
    {transform: 'translate(' + (to+from)/2 + 'px,' + Math.max(0,(source.y+y)/2-85) + 'px) rotate(-16deg)'},
    {transform: 'translate(' + to + 'px,' + y + 'px) scale(.2)', opacity: 0},
  ], {duration: 620, easing: 'ease-in-out'})
  motion.onfinish = motion.oncancel = () => icon.remove()
}

export function Shopping({ children, cart, setCart, orders, owned, pending, close, page }) {
  const [notice, notify] = useState(null)
  useEffect(() => {
    if (!notice) return
    const timer = setTimeout(() => notify(null), 2900)
    const clear = () => notify(null)
    window.addEventListener('hashchange', clear)
    return () => {
      clearTimeout(timer)
      window.removeEventListener('hashchange', clear)
    }
  }, [notice])
  function add(b, d, qty, source) {
    const item = cart.find(row => row.id === b.id && row.d === d)
    const count = d ? 1 : (item?.qty || 0) + qty
    close()
    if (d && owned.includes(b.id)) return notify({ error: 'Ebook đã có trong thư viện.' })
    if (d && pending.includes(b.id)) return notify({ error: 'Ebook đang chờ xử lý.' })
    if (!d && count > remaining(b, orders))
      return notify({ error: 'Số lượng vượt quá tồn kho. Vui lòng kiểm tra giỏ hàng.' })
    setCart(item
      ? cart.map(row => row === item ? { ...row, checked: true, qty: count } : row)
      : [...cart, {id: b.id, d, qty: count}])
    notify({ title: b.title, label: d && item ? 'Ebook đã có trong giỏ' : d ? 'Đã thêm ebook' : 'Đã thêm ' + qty + ' sách giấy' })
    animateBook(b, source)
  }
  return (
    <Add.Provider value={add}>
      {children}
      <div role="status" aria-live="polite">
        {notice && <div className="cartToast" key={notice.title + cart.length}>
          {notice.error || <>
            <CheckCircle2 />
            <span><b>{notice.label}</b><small>{notice.title}</small></span>
            <a href="#cart">Xem giỏ</a>
          </>}
          <button aria-label="Đóng thông báo" onClick={() => notify(null)}><X size={17} /></button>
        </div>}
      </div>
      <Contact key={page} />
    </Add.Provider>
  )
}

export function CartAction({ b, digital, qty = 1, compact, disabled }) {
  const add = useContext(Add)
  const label = 'Thêm vào giỏ hàng'
  return (
    <button className={compact ? 'quickCart' : 'secondary accent'} disabled={disabled}
      aria-label={compact ? label + ' ' + b.title : label}
      data-label={label} onClick={e => add(b, digital, qty, e.currentTarget.getBoundingClientRect())}>
      <ShoppingCart size={18} />{!compact && label}
    </button>
  )
}

export function QuickView({ b, digital, open, orders, cart, owned, pending, Stepper }) {
  const [d, choose] = useState(digital)
  const [qty, change] = useState(1)
  const stock = remaining(b, orders)
  const available = stock - (cart.find(row => !row.d && row.id === b.id)?.qty || 0)
  const message = d
    ? owned.includes(b.id) ? 'Đã có trong thư viện' : pending.includes(b.id) ? 'Đang chờ xử lý' : ''
    : stock === 0 ? 'Hết sách giấy' : available <= 0 ? 'Đã thêm tối đa vào giỏ' : ''
  return <div className="quickBook">
    <ShelfCover className="cover" src={b.cover} alt={b.title} />
    <div>
      <small>{b.category} · {b.code}</small>
      <h2>{b.title}</h2>
      <div>{b.author} · {b.fields['Nhà xuất bản']}</div>
      <BookPrice b={b} digital={d} />
      <p>{b.description}</p>
      <div className="formats">
        {[false,true].map(f => <button key={String(f)} aria-pressed={d===f} onClick={() => choose(f)}>
          {f ? 'Ebook' : 'Sách giấy'}<strong>{money(f ? b.digital : b.price)}</strong>
        </button>)}
      </div>
      <div className="inline quickQty">{message || (d ? 'Mở ebook sau khi xác nhận đơn hàng' : <>
        <Stepper qty={qty} change={change} max={available} /> Còn {stock} cuốn
      </>)}</div>
      <div className="buy">
        <CartAction b={b} digital={d} qty={qty} disabled={!!message} />
        <button className="primary" onClick={() => open('book',b,d)}>Xem chi tiết</button>
      </div>
    </div>
  </div>
}
