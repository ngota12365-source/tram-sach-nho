import { ShelfCover } from './ShelfCover'
import { deliveryDate } from './shipping'
import { onAuthStateChanged, signInWithEmailAndPassword, signOut } from 'firebase/auth'
import { admin, approve, watchQueue, checkTotal } from './cloud'
import React, { useState, useEffect } from 'react'
import { ArrowLeft, ShieldCheck, CheckCircle2, ClipboardList } from 'lucide-react'
import { pendingLabel, shippingLabel } from './access'
import { inventory, money } from './data'
import { Brand } from './Store'
import './admin.css'

export function Admin() {
  const [signedIn, setSignedIn] = useState(false)
  const [selected, select] = useState(null)
  const [result, setResult] = useState('')
  const [queue, setQueue] = useState([])
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)
  useEffect(() => {
    let stop
    const unsubscribe = onAuthStateChanged(admin.auth, user => {
      stop?.()
      setQueue([])
      setSignedIn(!!user)
      setLoading(!!user)
      if (user) stop = watchQueue((rows, cached) => {
        setLoading(cached)
        setQueue(rows)
      }, () => {
        setError('Không thể tải đơn. Hãy kiểm tra quyền quản trị và đăng nhập lại.')
        signOut(admin.auth)
      })
    })
    return () => { unsubscribe(); stop?.() }
  }, [])
  async function login(event) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    setBusy(true)
    setError('')
    try {
      await signInWithEmailAndPassword(admin.auth, form.get('email').trim(), form.get('password'))
    } catch {
      setError('Đăng nhập thất bại. Vui lòng kiểm tra email, mật khẩu và kết nối.')
    } finally { setBusy(false) }
  }
  return (
    <main className="adminPage wrap">
      <div className="between">
        <Brand />
        <a className="inline" href="#orders"><ArrowLeft size={16} /> Về đơn của tôi</a>
      </div>
      {!signedIn ? (
        <section className="panel adminLogin">
          <ShieldCheck size={42} />
          <h1>Đăng nhập quản trị</h1>
          <p>Duyệt đơn và mở khóa ebook cho khách hàng.</p>
          <form onSubmit={login}>
            <input name="email" type="email" placeholder="Email quản trị" aria-label="Email quản trị" autoComplete="username" required />
            <input name="password" type="password" placeholder="Mật khẩu" aria-label="Mật khẩu" autoComplete="current-password" required />
            {error && <span role="alert">{error}</span>}
            <button className="primary" disabled={busy || loading}>Đăng nhập</button>
          </form>
        </section>
      ) : (
        <>
          <div className="adminHeading between">
            <div>
              <small>TRẠM SÁCH NHỎ · ADMIN DEMO</small>
              <h1>Duyệt đơn hàng ({queue.length})</h1>
            </div>
            <button onClick={() => { signOut(admin.auth); select(null); setResult(''); setError('') }}>Đăng xuất</button>
          </div>
          {error && <p role="alert">{error}</p>}
          {loading && <p role="status">Đang đồng bộ đơn hàng…</p>}
          {result && <div className="adminResult" role="status">
            <CheckCircle2 size={20} /> {result}
          </div>}
          {!loading && !queue.length && <section className="panel adminEmpty">
            <ClipboardList size={34} />
            <h2>Không có đơn chờ duyệt</h2>
            <p>Đơn mới từ điện thoại và máy tính sẽ tự động xuất hiện ở đây.</p>
          </section>}
          {queue.map(order => {
            const {name, key} = order
            const paper = order.cart.some(row => !row.d)
            const ebook = order.cart.some(row => row.d)
            const date = order.createdAt || order.id
            const outcome = [ebook && 'Mở khóa ebook', paper && shippingLabel].filter(Boolean).join(' · ')
            return (
              <article className="panel adminOrder" key={key}>
                <div className="between">
                  <strong>TS{order.id} · {name}</strong>
                  <span className="buyerType">{order.profile === 'guest' ? 'Khách chưa đăng nhập'
                    : order.profile === 'demo' ? 'Tài khoản mẫu' : 'Thành viên'}</span>
                  <small>{new Date(date).toLocaleString('vi-VN')}</small>
                </div>
                {order.cart.map(row => {
                  const book = inventory.find(b => b.id === row.id)
                  return <div className="adminItem" key={row.id + ':' + row.d}>
                    {book && <ShelfCover src={book.cover} alt="" />}
                    <div><b>{book?.title || 'Sách đã ngừng bán'}</b>
                      <small>{row.d ? 'Ebook' : 'Sách giấy'} × {row.qty}</small>
                    </div>
                  </div>
                })}
                {paper && <p>{order.giaLai ? 'Gia Lai · ' : ''}Phí giao hàng {money(order.fee)} · Dự kiến nhận hàng: <b>{deliveryDate(date, order.giaLai)}</b></p>}
                <div className="between">
                  <div>{order.payment}
                    {order.discount > 0 && <p>Giảm {money(order.discount)} · {order.coupon}</p>}
                    <h2>{money(order.total)}</h2></div>
                  {!checkTotal(order) ? <span role="alert">Cần kiểm tra lại giá và tổng tiền</span> : selected !== key && <button className="primary" onClick={() => select(key)}>Duyệt đơn</button>}
                </div>
                {selected === key && <div className="adminConfirm">
                  <strong>{outcome}</strong>
                  {ebook && <p>Hãy kiểm tra giao dịch trước khi mở khóa. Bản demo không tự xác minh thanh toán.</p>}
                  <div className="inline">
                    <button className="secondary" onClick={() => select(null)}>Quay lại</button>
                    <button className="primary" disabled={busy || loading} onClick={async () => {
                      setBusy(true)
                      setError('')
                      setResult('')
                      try {
                        await approve(order)
                        select(null)
                        setResult('Đã duyệt TS' + order.id + ' · ' + outcome)
                      } catch {
                        setError('Không thể duyệt. Hãy kiểm tra kết nối hoặc trạng thái đơn.')
                      } finally { setBusy(false) }
                    }}>Xác nhận duyệt</button>
                  </div>
                </div>}
              </article>
            )
          })}
        </>
      )}
    </main>
  )
}
