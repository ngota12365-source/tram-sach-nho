import { Baubles, Lights, Pines } from './Noel'
import { Eye } from 'lucide-react'
import { BookPrice, CartAction } from './Shopping'
import React, { useState, useEffect, useRef } from 'react'
import {
  Bell,
  Gift,
  TrendingUp,
  Truck,
  ShieldCheck,
  Tag,
  Headset,
  Menu,
  Pause,
  Play,
  SlidersHorizontal,
  ShoppingCart,
  UserRound,
  Search,
  LayoutGrid,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Zap,
} from 'lucide-react'
import { money, selected, groups, all, categoryCovers } from './data'

function Wordmark() {
  return (
    <span className="wordmark">
      <img src="./catalog/tiem-sach-nho.webp" alt="" />
      <span>Trạm Sách Nhỏ</span>
    </span>
  )
}

export function Brand() {
  return (
    <a className="brand" href="#">
      <Wordmark />
    </a>
  )
}


export function Header({ count, browse, open, home, about, orders }) {
  const [q, setQ] = useState(''),
    [active, setActive] = useState('')
  const menuOpen = active === 'menu' || active === 'categories'
  const ref = useRef()
  useEffect(() => {
    const close = (e) => {
      if (!ref.current.contains(e.target) || e.key === 'Escape') setActive('')
    }
    document.addEventListener('pointerdown', close)
    document.addEventListener('keydown', close)
    return () => {
      document.removeEventListener('pointerdown', close)
      document.removeEventListener('keydown', close)
    }
  }, [])
  function search() {
    browse(all, q.trim())
    setActive('')
  }
  return (
    <header>
      <button className="campaign" onClick={() => browse('Ưu đãi Noel')}>
        <span className="snow" aria-hidden="true">
          {Array.from({ length: 72 }, (_, i) => (
            <i
              key={i}
              style={{
                left: ((i * 37) % 100) + '%',
                width: 2 + (i % 4) + 'px',
                animationDuration: 3 + (i % 7) * 0.45 + 's',
                animationDelay: -i * 0.49 + 's',
                '--drift': (i % 2 ? 1 : -1) * (6 + (i % 19)) + 'px',
              }}
            />
          ))}
        </span>
        <Gift /> Noel rộn ràng – Giảm đến <strong>40%</strong>
        <em>
          Mua ngay <ChevronRight size={16} />
        </em>
      </button>
      <div
        className="wrap head"
        ref={ref}
        onClick={(e) => {
          if (e.target.closest('a,.actions button,.popover button')) {
            setActive('')
            setQ('')
          }
        }}
      >
        <Brand />
        <a className={'headLink ' + (home ? 'accent' : '')} href="#">
          Trang chủ
        </a>
        <div className="menu">
          <button
            className="inline"
            aria-expanded={menuOpen}
            onClick={() => setActive(menuOpen ? '' : 'menu')}
          >
            <Menu aria-label="Menu" role="img" />
            <span>Sản phẩm</span>
            <ChevronDown size={16} />
          </button>
          {menuOpen && (
            <nav className="popover" aria-label="Điều hướng chính">
              <a className="compactLink" href="#">
                Trang chủ
              </a>
              <button
                className="compactLink productToggle"
                aria-expanded={active === 'categories'}
                aria-controls="productGroups"
                onClick={(event) => {
                  event.stopPropagation()
                  setActive(active === 'categories' ? 'menu' : 'categories')
                }}
              >
                Sản phẩm <ChevronDown size={18} />
              </button>
              <div id="productGroups">
                {groups.map((t) => (
                  <button key={t} onClick={() => browse(t)}>
                    {t}
                    <ChevronRight size={16} />
                  </button>
                ))}
              </div>
              <a className="compactLink" href="#about">
                Về chúng tôi
              </a>
            </nav>
          )}
        </div>
        <a
          className={'headLink ' + (about ? 'accent' : '')}
          aria-current={about ? 'page' : undefined}
          href="#about"
        >
          Về chúng tôi
        </a>
        <form
          className="search"
          onSubmit={(e) => {
            e.preventDefault()
            search()
          }}
        >
          <input
            type="search"
            placeholder="Tìm sách, tác giả..."
            aria-label="Tìm sách, tác giả"
            value={q}
            onChange={(e) => {
              setQ(e.target.value)
              setActive('search')
            }}
            onFocus={() => setActive('search')}
          />
          <button aria-label="Tìm kiếm">
            <Search />
          </button>
          {active === 'search' && q.trim() && (
            <div className="popover">
              {selected('', q)
                .slice(0, 4)
                .map((b) => (
                  <button
                    type="button"
                    key={b.id}
                    onClick={() => open('book', b)}
                  >
                    <img src={b.cover} alt="" />
                    {b.title}
                  </button>
                ))}
              <button className="accent">
                Tìm “{q}” <Search size={16} />
              </button>
            </div>
          )}
        </form>
        <nav className="actions">
          {[
            [Bell, 'Thông báo', 'notifications'],
            [ShoppingCart, 'Giỏ hàng', 'cart'],
            [UserRound, 'Tài khoản', 'account'],
          ].map(([Icon, label, key]) => (
            <button
              key={key}
              aria-label={label}
              onClick={(e) => {
                if (key === 'notifications') {
                  e.stopPropagation()
                  setActive(active === 'news' ? '' : 'news')
                } else open(key)
              }}
            >
              <Icon strokeWidth={1.7} />
              <span>{label}</span>
              {key === 'cart' && count > 0 && <b>{count}</b>}
            </button>
          ))}
          {active === 'news' && (
            <div className="popover news">
              <strong>Thông báo</strong>
              <button
                onClick={() => {
                  location.hash = 'game'
                }}
              >
                Lật thẻ Noel – Nhận 50 điểm
              </button>
              {orders.length > 0 && (
                <button onClick={() => open('Đơn hàng')}>
                  Đã ghi nhận đơn TS{orders[0].id}
                </button>
              )}
              <button onClick={() => browse('Ưu đãi Noel')}>
                Ưu đãi Noel – Giảm đến 40%
              </button>
              <button onClick={() => browse('Flash Sale')}>
                Flash Sale đang diễn ra
              </button>
              <button onClick={() => open('library')}>
                Xem thư viện ebook của bạn
              </button>
            </div>
          )}
        </nav>
      </div>
    </header>
  )
}
const banners = [
  [
    'noel',
    'Giáng sinh an lành, sách hay giảm nhanh! Ưu đãi đến 40%',
    'Ưu đãi Noel',
  ],
  ['best', 'Top sách bán chạy tháng này', 'Bestseller tháng'],
  ['discover', 'Mở trang sách – Mở cả thế giới. Khám phá tủ sách', all],
]
function Promo({ browse }) {
  const [slide, set] = useState(0),
    [paused, pause] = useState(
      () => matchMedia('(prefers-reduced-motion: reduce)').matches,
    ),
    touch = useRef()
  useEffect(() => {
    if (paused) return
    const timer = setTimeout(() => set((slide + 1) % 3), 6200)
    return () => clearTimeout(timer)
  }, [slide, paused])
  const [art, title, dest] = banners[slide]
  const file = art === 'discover' ? 'kham-pha' : art
  const src = './catalog/' + file + (art === 'discover' ? '.webp' : '.png')
  return (
    <section
      aria-label="Chiến dịch"
      className="carousel"
      onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        const dx = e.changedTouches[0].clientX - touch.current
        if (Math.abs(dx) > 36) set((slide + (dx > 0 ? 2 : 1)) % 3)
      }}
    >
      <button
        key={art}
        className="slide"
        data-art={art}
        onClick={() => browse(dest)}
      >
        <span className="bannerArt">
          <picture>
            <source media="(min-width: 600px)" srcSet={`./catalog/${file}-wide.webp`} />
            <img src={src} alt={title} fetchPriority="high" />
          </picture>
          {art === 'discover' && <Wordmark />}
        </span>
      </button>
      {[ChevronLeft, ChevronRight].map((Arrow, i) => (
        <button
          key={i}
          className={'arrow a' + i}
          aria-label={i ? 'Banner sau' : 'Banner trước'}
          onClick={() => set((slide + (i ? 1 : 2)) % 3)}
        >
          <Arrow />
        </button>
      ))}
      <div className="dots">
        {banners.map(([art, title], i) => (
          <button
            key={art}
            aria-label={title}
            aria-pressed={slide === i}
            onClick={() => set(i)}
          />
        ))}
      </div>
      <button
        className="pause"
        onClick={() => pause(!paused)}
        aria-label={paused ? 'Phát banner' : 'Tạm dừng banner'}
      >
        {paused ? <Play /> : <Pause />}
      </button>
    </section>
  )
}
export function Clock() {
  const [time, set] = useState(new Date())
  useEffect(() => {
    const interval = setInterval(() => set(new Date()), 1000)
    return () => clearInterval(interval)
  }, [])
  return (
    <div className="timer">
      <span>Kết thúc trong</span>
      {[
        23 - time.getHours(),
        59 - time.getMinutes(),
        59 - time.getSeconds(),
      ].map((n, i) => (
        <b key={i}>{String(n).padStart(2, '0')}</b>
      ))}
    </div>
  )
}

export function FS() {
  return (
    <span className="fs" aria-label="Flash Sale">
      F<Zap fill="currentColor" />S
    </span>
  )
}
// Visible bounds of covers with white margins, measured on a 200 × 200 grid.
const coverBounds = {
  VH001: [36, 0, 164, 200], VH002: [38, 3, 162, 197],
  VH003: [32, 0, 168, 200], VH004: [34, 0, 166, 200],
  VH005: [28, 3, 172, 197], KT001: [35, 10, 165, 183],
  KT003: [36, 0, 164, 200], KT004: [43, 8, 157, 193],
  KT006: [36, 0, 164, 200], TL002: [42, 4, 157, 197],
  TL003: [35, 0, 165, 200], TL004: [41, 10, 159, 190],
  TL005: [36, 3, 164, 197], TL006: [37, 0, 164, 200],
  TN002: [40, 3, 160, 197], TN004: [33, 7, 167, 192],
  TN006: [21, 2, 179, 198], TH001: [32, 0, 168, 200],
  TH004: [35, 2, 165, 198], TH006: [36, 2, 164, 198],
}

function ShelfCover({ src }) {
  const bounds = coverBounds[src.split('/').pop().split('.')[0]]
  let style
  if (bounds) {
    const [left, top, right, bottom] = bounds
    style = {
      '--ratio': (right - left) / (bottom - top),
      clipPath: `inset(${top / 2}% ${(200 - right) / 2}% ${(200 - bottom) / 2}% ${left / 2}%)`,
      '--scale': 200 / (bottom - top),
      translate: `${(200 - left - right) / 4}% ${(200 - top - bottom) / 4}%`,
    }
  }
  return <span className="shelfCover"><img src={src} style={style} alt="" /></span>
}

export function Card({ b, open, digital = false, flash = false }) {
  return (
    <article className="card">
      <button className="bookLink" onClick={() => open('book', b, digital)}>
      <span className="bookArt"><ShelfCover src={b.cover} /></span>
      <span className="title">
        {!digital && b.sale && <FS />}
        {digital && <span className="tag">Ebook</span>}
        {b.title}
      </span>
      <BookPrice b={b} digital={digital} />
      <small className="otherPrice">
        {digital ? 'Sách giấy' : 'Ebook'} {money(digital ? b.price : b.digital)}
      </small>
      {flash && (
        <span className="bar" style={{ '--sold': b.sold + '%' }}>
          Đã bán {b.sold}
        </span>
      )}
      </button>
      <div className="quickTools">
        <button aria-label={'Xem nhanh ' + b.title} data-label="Xem nhanh"
          onClick={() => open('quick', b, digital)}>
          <Eye size={18} />
        </button>
        <CartAction b={b} digital={digital} compact />
      </div>
    </article>
  )
}
function Flash({ open, browse }) {
  const rail = useRef(),
    [edges, set] = useState([true, false])
  function update() {
    const r = rail.current
    set([r.scrollLeft < 2, r.scrollWidth - r.scrollLeft - r.clientWidth < 2])
  }
  useEffect(() => {
    const observer = new ResizeObserver(update)
    observer.observe(rail.current)
    return () => observer.disconnect()
  }, [])
  return (
    <section className="flash">
      <div className="sale panel">
        <h2 aria-label="Flash Sale">
          FLA
          <Zap fill="#ffb424" stroke="#ffb424" />H SALE
        </h2>
        <Clock />
        <Lights />
        <button onClick={() => browse('Flash Sale')}>
          Xem tất cả <ChevronRight />
        </button>
      </div>
      <div className="strip">
        <div className="rail" ref={rail} onScroll={update}>
          {selected('Flash Sale').map((b) => (
            <Card key={b.id} {...{ b, open }} flash />
          ))}
        </div>
        {[ChevronLeft, ChevronRight].map(
          (Icon, i) =>
            !edges[i] && (
              <button
                key={i}
                className={'arrow a' + i}
                aria-label={i ? 'Xem sách tiếp theo' : 'Xem sách trước'}
                onClick={() =>
                  rail.current.scrollBy({
                    left: (i ? 1 : -1) * (rail.current.clientWidth + 12),
                    behavior: 'smooth',
                  })
                }
              >
                <Icon />
              </button>
            ),
        )}
      </div>
    </section>
  )
}
const benefits = [
  [Truck, 'Giao hàng toàn quốc', 'Nhận sách sau 3 ngày'],
  [ShieldCheck, 'Sách chính hãng', 'Đảm bảo chất lượng'],
  [Tag, 'Ưu đãi hấp dẫn', 'Giảm giá đến 40%'],
  [Headset, 'Hỗ trợ 24/7', 'Luôn sẵn sàng đồng hành'],
]

function Benefits() {
  const [paused, setPaused] = useState(false)
  const Control = paused ? Play : Pause
  return (
    <section className="benefits" aria-label="Quyền lợi khi mua sách">
      <div className="benefitWindow" data-paused={paused}>
        {[0, 1].map(copy => (
          <ul key={copy} aria-hidden={copy === 1}>
            {benefits.map(([Icon, title, detail]) => (
              <li key={title}>
                <Icon aria-hidden="true" strokeWidth={1.8} />
                <div><strong>{title}</strong><span>{detail}</span></div>
              </li>
            ))}
          </ul>
        ))}
      </div>
      <button type="button" onClick={() => setPaused(!paused)}
        aria-label={paused ? 'Tiếp tục chạy thông tin' : 'Tạm dừng chạy thông tin'}>
        <Control size={16} />
      </button>
    </section>
  )
}

export function Home({ browse, open }) {
  const [tab, set] = useState('Xu hướng theo ngày')
  return (
    <>
      <Promo browse={browse} />
      <Benefits />
      <Flash {...{ open, browse }} />
      <section className="panel">
        <h2 className="sectionTitle">
          <LayoutGrid />
          Danh mục sản phẩm
          <Baubles />
        </h2>
        <nav className="groups">
          {groups.map((name, i) => (
            <button key={name} onClick={() => browse(name)}>
              <ShelfCover src={categoryCovers[i]} />
              {name}
            </button>
          ))}
        </nav>
      </section>
      <section className="panel">
        <h2 className="sectionTitle tinted">
          <TrendingUp />
          Xu hướng mua sắm
          <Pines />
        </h2>
        <div className="tabs">
          {['Xu hướng theo ngày', 'Bestseller tháng'].map((t) => (
            <button key={t} aria-pressed={tab === t} onClick={() => set(t)}>
              {t}
            </button>
          ))}
        </div>
        <div className="grid" key={tab}>
          {selected(tab).map((b) => (
            <Card key={b.id} {...{ b, open }} />
          ))}
        </div>
        <button className="more secondary" onClick={() => browse(tab)}>
          Xem thêm
        </button>
      </section>
    </>
  )
}
export function Crumbs({ children }) {
  return (
    <nav className="crumbs">
      <a href="#">Trang chủ</a>
      <ChevronRight />
      {children}
    </nav>
  )
}

const ranges = ['Dưới 100.000 đ', '100.000 – 199.999 đ', 'Từ 200.000 đ']
export function Catalog({ name, q, browse, open }) {
  const [fmt, change] = useState(name === 'Ebook' ? 'Ebook' : ''),
    [sort, setSort] = useState(''),
    [limits, setLimits] = useState([]),
    [filter, setFilter] = useState(false)
  const digital = fmt === 'Ebook',
    price = digital ? 'digital' : 'price'
  const list = selected(name, q).filter(
    (b) =>
      (!digital || !b.printOnly) &&
      (!limits.length ||
        limits.includes(Math.min(2, Math.floor(b[price] / 100000)))),
  )
  if (sort === 'sold') list.sort((a, b) => b.sold - a.sold)
  else if (sort) list.sort((a, b) => Number(sort) * (a[price] - b[price]))
  return (
    <>
      <Crumbs>{q ? 'Tìm kiếm' : name}</Crumbs>
      <div className="listing">
        <button
          className="toggleFilter panel inline"
          onClick={() => setFilter(!filter)}
          aria-expanded={filter}
        >
          <SlidersHorizontal size={18} />
          Nhóm sản phẩm và bộ lọc
          <ChevronDown size={18} />
        </button>
        <aside className={'panel filters ' + (filter ? 'show' : '')}>
          <strong>Nhóm sản phẩm</strong>
          {groups.map((t) => (
            <button
              className={name === t ? 'accent' : ''}
              key={t}
              onClick={() => browse(t)}
            >
              {t}
            </button>
          ))}
          <strong>Giá</strong>
          {ranges.map((r, i) => (
            <label key={r}>
              <input
                type="checkbox"
                checked={limits.includes(i)}
                onChange={(e) =>
                  setLimits(
                    e.target.checked
                      ? [...limits, i]
                      : limits.filter((n) => n !== i),
                  )
                }
              />
              {r}
            </label>
          ))}
          {name !== 'Ebook' && (
            <>
              <strong>Định dạng</strong>
              {['', 'Sách giấy', 'Ebook'].map((f) => (
                <label key={f}>
                  <input
                    type="radio"
                    checked={fmt === f}
                    onChange={() => change(f)}
                  />
                  {f || 'Tất cả'}
                </label>
              ))}
            </>
          )}
        </aside>
        <section className="panel results">
          <div className="sort">
            <h2>
              {q ? 'Kết quả cho “' + q + '”' : name} ({list.length})
            </h2>
            <label>
              Sắp xếp theo{' '}
              <select value={sort} onChange={(e) => setSort(e.target.value)}>
                <option value="">Đề xuất</option>
                <option value="sold">Bán chạy</option>
                <option value="1">Giá tăng dần</option>
                <option value="-1">Giá giảm dần</option>
              </select>
            </label>
          </div>
          <div className="grid">
            {list.map((b) => (
              <Card key={b.id} {...{ b, open, digital }} />
            ))}
          </div>
          {!list.length && (
            <div className="empty">
              <p>Không tìm thấy sách phù hợp.</p>
              <button
                className="primary"
                onClick={() => {
                  setLimits([])
                  change('')
                  browse(all)
                }}
              >
                Xem tất cả sản phẩm
              </button>
            </div>
          )}
        </section>
      </div>
    </>
  )
}
