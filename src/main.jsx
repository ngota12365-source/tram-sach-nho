import { accessFor, editions, pendingLabel, shippingLabel } from './access'
import { Reader } from './Reader'
import { ChristmasEdges } from './Noel'
import { Snowfall } from './Snowfall'
import { SetupQR, canConfigure } from './PaymentQR'
import React, { useState, useEffect, useRef } from 'react'
import { createRoot } from 'react-dom/client'
import { Header, Home, Catalog } from './Store'
import { About, Footer } from './ShopInfo'
import { Product } from './Product'
import { books, all } from './data'
import { ShopDialog } from './ShopDialog'
import '@fontsource/be-vietnam-pro/400.css'
import '@fontsource/be-vietnam-pro/500.css'
import '@fontsource/be-vietnam-pro/700.css'
import '@fontsource/be-vietnam-pro/800.css'
import './style.css'
import './shop.css'
import { OrderPage } from './OrderPage'
import './order.css'

import { pages, useMembers } from './members'
import { Invitation, Game } from './Game'
import { AccountPage } from './Account'
import { Admin } from './Admin'
import { Gift } from 'lucide-react'
import './member.css'
import '@fontsource/lora/400.css'
import '@fontsource/lora/700.css'
import './reading.css'
import './noel.css'
import './shopInfo.css'
import { Shopping } from './Shopping'
import './shopping.css'
import './snowfall.css'
import './orders.css'
import './winterPages.css'

function App() {
  const [hash, setHash] = useState(location.hash)
  const [modal, setModal] = useState(null)
  const state = useMembers()
  const { cart, orders, saved } = state.member
  const previousOrders = useRef([])
  const [notice, setNotice] = useState(null)
  useEffect(() => {
    const approved = orders.find(o => o.key && !o.cancelled && o.status !== pendingLabel &&
      previousOrders.current.some(old => old.key === o.key && old.status === pendingLabel))
    previousOrders.current = orders
    if (approved) setNotice(approved)
  }, [orders])
  useEffect(() => {
    if (!notice) return
    const timer = setTimeout(() => setNotice(null), 6500)
    return () => clearTimeout(timer)
  }, [notice])
  const { setCart, setSaved } = state
  const account = {
    ...state,
    switchTo(key, member) {
      state.switchTo(key, member)
      setCoupon('')
      close()
      location.hash = key === 'guest' ? 'login' : 'account'
    },
  }
  const close = () => setModal(null)
  function open(view, b, digital = false) {
    if (view === 'reader') {
      close()
      location.hash = 'read=' + b.id
      return
    }
    const destination = {
      account: 'account',
      library: 'library',
      'Đơn hàng': 'orders',
      'Sách yêu thích': 'likes',
    }[view]
    if (destination) {
      close()
      location.hash = destination
      window.scrollTo(0, 0)
      return
    }
    if (['cart', 'checkout', 'buy'].includes(view)) {
      close()
      location.hash =
        view === 'buy'
          ? new URLSearchParams({
              page: 'checkout',
              buy: b.id,
              format: b.d ? 'ebook' : 'print',
              qty: b.qty,
            }).toString()
          : view
      window.scrollTo(0, 0)
    } else if (view === 'book') {
      close()
      location.hash = new URLSearchParams({
        book: b.id,
        format: digital ? 'ebook' : 'print',
      }).toString()
      window.scrollTo(0, 0)
    } else {
      if (view === 'success') {
        history.replaceState(null, '', '#orders')
        setHash('#orders')
        window.scrollTo(0, 0)
      }
      setModal({ view, b, digital })
    }
  }
  useEffect(() => {
    function update() {
      setHash(location.hash)
      close()
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', update)
    return () => window.removeEventListener('hashchange', update)
  }, [])
  function browse(name, q = '') {
    close()
    location.hash = new URLSearchParams({ name, q }).toString()
    window.scrollTo(0, 0)
  }
  const params = new URLSearchParams(hash.slice(1))
  const page = params.get('page') || hash.slice(1)
  const isMemberPage = Object.hasOwn(pages, page)
  const readingId = Number(params.get('read'))
  const pageTitle = params.has('read')
    ? editions.find((b) => b.id === readingId)?.title || 'Đọc ebook'
    : canConfigure && page === 'payment-settings'
      ? 'Mã QR nhận tiền'
      : isMemberPage
        ? pages[page]
        : page === 'cart'
          ? 'Giỏ hàng'
          : page === 'checkout'
            ? 'Thanh toán'
            : page === 'about'
              ? 'Về chúng tôi'
              : ''
  const [coupon, setCoupon] = useState('')
  const current = books.find((b) => b.id === Number(params.get('book')))
  const name = params.get('name') === 'Tất cả sách' ? all : params.get('name'),
    q = params.get('q') || ''
  const common = { open, browse }
  const shopping = { cart, setCart, orders, saved, setSaved }
  const { owned, pending } = accessFor(state.id, orders, state.member.resetSample)
  useEffect(() => {
    document.title =
      (page === 'admin' ? 'Duyệt đơn hàng' : pageTitle || current?.title || name || 'Sách giấy & Ebook') +
      ' | Trạm Sách Nhỏ'
  }, [pageTitle, current, name, page])
  if (page === 'admin') return <Admin />
  if (params.has('read'))
    return (
      <Reader
        key={readingId}
        id={readingId}
        account={account}
        owned={owned}
        pending={pending}
      />
    )
  if (canConfigure && page === 'payment-settings') return <SetupQR />
  return (
    <>
      {state.failed && (
        <div role="alert">Không thể lưu dữ liệu trong trình duyệt này.</div>
      )}
      {notice && notice.profile === state.id && !modal && (
        <div role="status" className="cartToast">
          <span>TS{notice.id} đã duyệt
            {notice.cart.some(r => r.d) && <small>Đã mở khóa ebook</small>}
            {notice.status === shippingLabel && <small>{shippingLabel}</small>}
          </span>
          <a href="#orders" onClick={() => setNotice(null)}>Xem đơn</a>
          <button aria-label="Đóng thông báo" onClick={() => setNotice(null)}>×</button>
        </div>
      )}
      <Header
        key={hash}
        {...common}
        home={!pageTitle && !name && !current}
        about={page === 'about'}
        orders={orders}
        count={cart.reduce((n, item) => n + item.qty, 0)}
      />
      <Snowfall quiet={page === 'checkout' || page === 'cart' || isMemberPage || page === 'game'} />
      <Shopping {...{cart, setCart, orders, owned, pending, close, page}}>
      <div className="winterScene">
      <ChristmasEdges />
      <main className="wrap">
        {page === 'about' ? (
          <About />
        ) : page === 'game' ? (
          <Game account={account} />
        ) : isMemberPage ? (
          <AccountPage
            key={state.id + page}
            {...{ ...common, account, page, owned, pending, setCoupon }}
          />
        ) : pageTitle ? (
          <OrderPage
            key={hash}
            {...{
              ...common,
              ...shopping,
              account,
              params,
              owned,
              pending,
              coupon,
              setCoupon,
              page,
            }}
          />
        ) : current ? (
          <Product
            key={hash}
            {...{
              ...common,
              ...shopping,
              owned,
              pending,
              b: current,
              digital: params.get('format') === 'ebook' && !current.printOnly,
            }}
          />
        ) : name ? (
          <Catalog key={hash} {...{ ...common, name, q }} />
        ) : (
          <Home {...common} />
        )}
      </main>
      </div>
      {!pageTitle && !current && !name && (
        <>
          <Invitation
            key={hash}
            replay={hash === '#invite'}
            blocked={!!modal}
            start={() => {
              location.hash = 'game'
            }}
          />
          <a className="floatingGift" href="#game">
            <Gift />
            Chơi nhận quà
          </a>
        </>
      )}
      <Footer open={open} />
      {modal && (
        <ShopDialog
          key={modal.view + modal.b?.id}
          {...{
            ...modal,
            ...common,
            owned,
            pending,
            close,
            ...shopping,
          }}
        />
      )}
      </Shopping>
    </>
  )
}
createRoot(document.getElementById('root')).render(<App />)
