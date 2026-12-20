import React, { useState } from 'react'
import { ArrowLeft, ShieldCheck, CheckCircle2, ClipboardList } from 'lucide-react'
import { deliveryDate, pendingLabel, shippingLabel, status } from './access'
import { inventory, money } from './data'
import { Brand } from './Store'
import './admin.css'

export function Admin({ account }) {
  const [signedIn, setSignedIn] = useState(false)
  const [selected, select] = useState(null)
  const [result, setResult] = useState('')
  const queue = Object.entries(account.people).flatMap(([owner, member]) =>
    member.orders.filter(o => status(o) === pendingLabel).map(order => ({
      order, owner, name: member.name || 'Khách', key: owner + ':' + order.id,
    })),
  ).sort((a, b) => b.order.id - a.order.id)

  return (
    <main className="adminPage wrap">
      <div className="between">
        <Brand />
        <a className="inline" href="#orders"><ArrowLeft size={16} /> Về đơn của tôi</a>
      </div>
      {!signedIn ? (
        <section className="panel adminLogin">
          <ShieldCheck size={42} />
          <h1>Admin demo</h1>
          <p>Tài khoản này chỉ dùng để duyệt đơn hàng trên trình duyệt hiện tại. Bạn có thể mở tab khách hàng bên cạnh để xem kết quả.</p>
          <button className="primary" onClick={() => setSignedIn(true)}>Đăng nhập bằng tài khoản admin demo</button>
        </section>
      ) : (
        <>
          <div className="adminHeading between">
            <div>
              <small>TRẠM SÁCH NHỎ · ADMIN DEMO</small>
              <h1>Duyệt đơn hàng ({queue.length})</h1>
            </div>
            <button onClick={() => { setSignedIn(false); select(null); setResult('') }}>Đăng xuất</button>
          </div>
          {account.failed && <p role="alert">Không thể lưu dữ liệu trên trình duyệt này.</p>}
          {result && !account.failed && <div className="adminResult" role="status">
            <CheckCircle2 size={20} /> {result}
          </div>}
          {!queue.length && <section className="panel adminEmpty">
            <ClipboardList size={34} />
            <h2>Không có đơn chờ duyệt</h2>
            <p>Đơn mới đặt trên trình duyệt này sẽ xuất hiện ở đây.</p>
          </section>}
          {queue.map(({ order, owner, name, key }) => {
            const paper = order.cart.some(row => !row.d)
            const ebook = order.cart.some(row => row.d)
            const date = order.createdAt || order.id
            const outcome = [ebook && 'Mở khóa ebook', paper && shippingLabel].filter(Boolean).join(' · ')
            return (
              <article className="panel adminOrder" key={key}>
                <div className="between">
                  <strong>TS{order.id} · {name}</strong>
                  <small>{new Date(date).toLocaleString('vi-VN')}</small>
                </div>
                {order.cart.map(row => {
                  const book = inventory.find(b => b.id === row.id)
                  return <div className="adminItem" key={row.id + ':' + row.d}>
                    {book && <img src={book.cover} alt="" />}
                    <div><b>{book?.title || 'Sách đã ngừng bán'}</b>
                      <small>{row.d ? 'Ebook' : 'Sách giấy'} × {row.qty}</small>
                    </div>
                  </div>
                })}
                {paper && <p>Dự kiến nhận hàng: <b>{deliveryDate(date)}</b></p>}
                <div className="between">
                  <div>{order.payment}<h2>{money(order.total)}</h2></div>
                  {selected !== key && <button className="primary" onClick={() => select(key)}>Duyệt đơn</button>}
                </div>
                {selected === key && <div className="adminConfirm">
                  <strong>{outcome}</strong>
                  {ebook && <p>Hãy kiểm tra giao dịch trước khi mở khóa. Bản demo không tự xác minh thanh toán.</p>}
                  <div className="inline">
                    <button className="secondary" onClick={() => select(null)}>Quay lại</button>
                    <button className="primary" onClick={() => {
                      account.approveOrder(owner, order.id)
                      select(null)
                      setResult('Đã duyệt TS' + order.id + ' · ' + outcome)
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
