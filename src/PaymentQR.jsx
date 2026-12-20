import React, { useEffect, useState } from 'react'
import QRCode from 'qrcode'
import { paymentCode } from './vietqr'
import { QrCode, Copy, Check, ArrowLeft } from 'lucide-react'
import { money } from './data'

export const canConfigure =
  import.meta.env.DEV && ['localhost', '127.0.0.1'].includes(location.hostname)
const labels = { momo: 'Ví MoMo', atm: 'ATM / Internet Banking' }
const [recipients = {}] = Object.values(
  import.meta.glob('./payment-qr/recipients.json', { eager: true, import: 'default' }),
)
const files = import.meta.glob('./payment-qr/*.{png,jpg,jpeg,webp}', {
  eager: true,
  query: '?url',
  import: 'default',
})
function source(method) {
  const file = Object.keys(files).find((path) =>
    path.startsWith('./payment-qr/' + method + '.'),
  )
  if (file) return files[file]
  if (canConfigure) {
    try {
      return localStorage.getItem('tram.qr.' + method)
    } catch {
      return null
    }
  }
}
function Field({ label, value, display = value }) {
  const [copied, set] = useState(false)
  async function copy() {
    try {
      await navigator.clipboard.writeText(String(value))
      set(true)
      setTimeout(() => set(false), 1800)
    } catch {
      set(null)
    }
  }
  return (
    <div className="transferField">
      <div>
        <small>{label}</small>
        <strong>{display}</strong>
      </div>
      {copied === null ? (
        <small>Chọn để sao chép</small>
      ) : (
        <button
          type="button"
          aria-label={'Sao chép ' + label.toLowerCase()}
          onClick={copy}
        >
          {copied ? <Check /> : <Copy />}
        </button>
      )}
    </div>
  )
}
export function PaymentQR({ method, total, orderId }) {
  const original = recipients[method]
  const [url, setUrl] = useState(() => original ? null : source(method))
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    if (!original) return
    let active = true
    async function generate() {
      try {
        const payload = paymentCode(original, total, orderId)
        const image = await QRCode.toDataURL(payload, {
          errorCorrectionLevel: 'M', margin: 4, scale: 12,
        })
        if (active) setUrl(image)
      } catch {
        if (active) setFailed(true)
      }
    }
    generate()
    return () => { active = false }
  }, [original, total, orderId])
  return (
    <div className={'transfer ' + method} aria-live="polite">
      {url ? (
        <a
          href={url}
          download={
            method + '-' + orderId + '-' + total +
            '.' +
            (url.startsWith('data:')
              ? url.split(';')[0].split('/')[1]
              : url.split('.').pop())
          }
        >
          <img
            alt={'Mã QR ' + labels[method]}
            src={url}
            onError={() => { setFailed(true); setUrl(null) }}
          />
          Tải mã QR
        </a>
      ) : (
        <div className="missingQR">
          <QrCode size={40} />
          {failed ? 'Không tạo được mã QR' : original ? 'Đang tạo mã QR…' : 'Chưa có mã QR'}
          <br />
          {labels[method]}
        </div>
      )}
      <div>
        <strong>
          {url
            ? 'Quét mã bằng ứng dụng ' +
              (method === 'momo' ? 'MoMo' : 'ngân hàng')
            : 'Thanh toán thử qua ' + labels[method]}
        </strong>
        {original && url && (
          <p>Người nhận <b>VO THANH TRI</b> · Mã đã điền số tiền và nội dung đơn hàng.</p>
        )}
        {!url && (!original || failed) && <p>Bạn vẫn có thể xác nhận đặt hàng để thử quy trình.</p>}
        <Field label="Số tiền" value={total} display={money(total)} />
        <Field label="Nội dung chuyển khoản" value={'TS' + orderId} />
      </div>
    </div>
  )
}

function QRFile({ method }) {
  const [url, set] = useState(() => source(method))
  const [error, report] = useState('')
  const key = 'tram.qr.' + method
  if (recipients[method]) return (
    <section className="panel">
      <h2>{labels[method]}</h2>
      <p>Đã bật VietQR theo số tiền từng đơn hàng.</p>
    </section>
  )
  const fixed = Object.keys(files).some((path) =>
    path.startsWith('./payment-qr/' + method + '.'),
  )
  async function upload(e) {
    const file = e.target.files[0]
    if (!file) return
    e.target.value = ''
    if (
      !['image/png', 'image/webp', 'image/jpeg'].includes(file.type) ||
      file.size > 1500000
    ) {
      report('Vui lòng chọn ảnh PNG, JPG hoặc WebP tối đa 1,5 MB.')
      return
    }
    const reader = new FileReader()
    reader.onerror = () => report('Không đọc được tệp.')
    reader.onload = async () => {
      try {
        const img = new Image()
        img.src = reader.result
        await img.decode()
        localStorage.setItem(key, reader.result)
        set(reader.result)
        report('')
      } catch {
        report(
          'Không lưu được ảnh. Hãy kiểm tra định dạng hoặc chọn ảnh nhỏ hơn.',
        )
      }
    }
    reader.readAsDataURL(file)
  }
  return (
    <section className="panel">
      <h2>{labels[method]}</h2>
      {url ? (
        <img src={url} alt={'QR ' + labels[method]} />
      ) : (
        <QrCode size={65} />
      )}
      {fixed ? (
        <p>Mã đã được cài trong mã nguồn.</p>
      ) : (
        <>
          <input
            aria-label={labels[method]}
            type="file"
            accept="image/png,image/jpeg,image/webp"
            onChange={upload}
          />
          {url && (
            <button
              className="danger"
              onClick={() => {
                localStorage.removeItem(key)
                set(null)
                report('')
              }}
            >
              Xóa ảnh
            </button>
          )}
        </>
      )}
      {error && <p role="alert">{error}</p>}
    </section>
  )
}
export function SetupQR() {
  return (
    <main className="qrSetup">
      <a className="inline" href="#">
        <ArrowLeft /> Trạm Sách Nhỏ
      </a>
      <h1>Mã QR nhận tiền</h1>
      <p>
        Chọn ảnh QR nhận tiền tĩnh từ MoMo và ứng dụng ngân hàng. Ảnh được lưu
        tự động trên trình duyệt này, chỉ dùng cho bản demo cục bộ. Hãy kiểm tra
        đúng người nhận trước khi chia sẻ màn hình.
      </p>
      <div>
        <QRFile method="momo" />
        <QRFile method="atm" />
      </div>
      <a className="primary" href="#cart">
        Về giỏ hàng
      </a>
    </main>
  )
}
