import { pendingLabel, timing, status } from './access'
import React, { useEffect, useRef } from 'react'
import { X, Minus, Plus } from 'lucide-react'
import OrderProgress from './OrderProgress'
import { QuickView } from './Shopping'
import { giaLaiFee, standardFee, shippingThreshold } from './shipping'

function ShippingPolicy() {
  const amount = value => value.toLocaleString('vi-VN') + 'đ'
  const threshold = amount(shippingThreshold)
  return (
    <table className="shippingPolicy" aria-labelledby="heading">
      <thead>
        <tr>
          <th scope="col">Khu vực giao hàng</th>
          <th scope="col">Giá trị đơn hàng</th>
          <th scope="col">Phí giao hàng</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row">Nội thành tỉnh Gia Lai</th>
          <td>Dưới {threshold}</td>
          <td>{amount(giaLaiFee)}</td>
        </tr>
        <tr>
          <th scope="row">Ngoại thành tỉnh Gia Lai</th>
          <td>Dưới {threshold}</td>
          <td>{amount(standardFee)}</td>
        </tr>
        <tr>
          <th scope="row">Toàn tỉnh (nội &amp; ngoại thành)</th>
          <td>Từ {threshold} trở lên</td>
          <td>Miễn phí (0đ)</td>
        </tr>
      </tbody>
    </table>
  )
}

const info = {
  'Hướng dẫn mua hàng':
    'Chọn đầu sách, chọn định dạng rồi thêm vào giỏ hàng. Kiểm tra số lượng và xác nhận đơn. Ebook chỉ được mở sau khi đơn hàng được xác nhận.',
  'Đổi trả':
    'Nếu nhận nhầm sách hoặc sách bị hư hỏng, hãy liên hệ 1800 9050 và cung cấp mã đơn hàng để được hỗ trợ. Với đơn đang chờ xử lý, bạn có thể chọn Hủy đơn trong mục Đơn hàng.',
  'Bảo mật và điều khoản':
    'Đây là website demo phục vụ học tập. Thông tin tài khoản, giỏ hàng, đơn hàng và tiến độ đọc được lưu trên trình duyệt của thiết bị này. Hãy sử dụng thông tin mẫu khi đặt hàng. Bạn không cần chuyển tiền thật.',
}
export function Stepper({ qty, change, max }) {
  return (
    <div className="step">
      <button
        aria-label="Giảm số lượng"
        disabled={qty <= 1}
        onClick={() => change(qty - 1)}
      >
        <Minus />
      </button>
      {qty}
      <button
        aria-label="Tăng số lượng"
        disabled={qty >= max}
        onClick={() => change(qty + 1)}
      >
        <Plus />
      </button>
    </div>
  )
}
function Sample({ b, close }) {
  return (
    <div className="reader">
      <h2>{b.title}</h2>
      <p>{b.author} · Đọc thử</p>
      <article>
        {b.sample.map(([heading, body]) => (
          <section key={heading}>
            <h3>{heading}</h3>
            <p>{body}</p>
          </section>
        ))}
      </article>
      <button className="primary" onClick={close}>
        Trở lại trang sách
      </button>
    </div>
  )
}
export function ShopDialog(props) {
  const { close, view, open, orders } = props

  const ref = useRef()
  useEffect(() => {
    const el = ref.current
    el.showModal()
    return () => el.close()
  }, [])
  const labels = {
    teamPhoto: 'Nhóm 06 · Trạm Sách Nhỏ',
    'Giao hàng': 'Chính sách giao hàng',
    account: 'Tài khoản',
    library: 'Thư viện của tôi',

    sample: 'Đọc thử',
    quick: 'Xem nhanh',
    success: 'Đặt hàng thành công',
  }
  const order = view === 'success' && orders.find(o => o.id === props.b?.id)
  const ebooks = order && order.cart.some(i => i.d)
  return (
    <dialog
      className={view === 'quick' ? 'quickDialog' : view === 'teamPhoto' ? 'teamDialog' : undefined}
      ref={ref}
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close()
      }}
      aria-labelledby="heading"
    >
      <div className="inside">
        <div className="between top">
          <strong id="heading">{labels[view] || view}</strong>
          <button aria-label="Đóng" onClick={close}>
            <X />
          </button>
        </div>
        {view === 'teamPhoto' ? (
          <img className="teamPhoto" src="./team-noel.png" width="621" height="876"
            alt="Mười một thành viên Nhóm 06 đội mũ Noel và tạo hình trái tim bằng tay" />
        ) : view === 'quick' ? (
          <QuickView {...props} Stepper={Stepper} />
        ) : view === 'sample' ? (
          <Sample {...props} />
        ) : view === 'success' ? (
          <div className="orderSuccess">
            <strong>Mã đơn TS{props.b?.id}</strong>
            {order && <OrderProgress order={order}/>}
            {ebooks && status(order) === pendingLabel && (
              <p>
                {timing}
                <br />
                Ebook vẫn khóa trong thời gian chờ xác nhận.
              </p>
            )}
            {ebooks && !order.cancelled && status(order) !== pendingLabel && <p>Ebook đã mở khóa trong thư viện.</p>}
            <button className="primary" onClick={() => open('Đơn hàng')}>
              Xem đơn hàng
            </button>
          </div>
        ) : view === 'Giao hàng' ? (
          <ShippingPolicy />
        ) : (
          <p>{info[view]}</p>
        )}
      </div>
    </dialog>
  )
}
