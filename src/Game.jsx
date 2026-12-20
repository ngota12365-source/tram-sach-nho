import React, { useEffect, useRef, useState } from 'react'
import {
  X,
  Snowflake,
  Gift,
  RotateCcw,
  Coins,
  ArrowRight,
  Check,
} from 'lucide-react'
import { money } from './data'

const inviteKey = 'tram.noel.seen'
let shownThisVisit = false

export function Invitation({ start, replay, blocked }) {
  const ref = useRef()
  useEffect(() => {
    if (blocked) return
    if (!replay) {
      if (shownThisVisit) return
      try {
        if (sessionStorage.getItem(inviteKey)) return
      } catch {}
    }
    const dialog = ref.current
    function show() {
      dialog.showModal()
      shownThisVisit = true
      try {
        sessionStorage.setItem(inviteKey, 'yes')
      } catch {}
    }
    const timer = setTimeout(show, replay ? 0 : 3000)
    return () => {
      clearTimeout(timer)
      dialog.close()
    }
  }, [replay, blocked])
  return (
    <dialog
      className="invite"
      ref={ref}
      aria-labelledby="invite-title"
      onClick={(e) => {
        if (e.target === ref.current) ref.current.close()
      }}
    >
      <div>
        <button
          aria-label="Đóng quảng cáo"
          className="dismiss"
          onClick={() => ref.current.close()}
        >
          <X size={20} />
        </button>
        <img
          src="./penguin.webp"
          alt="Chim cánh cụt và những tấm thẻ Giáng sinh"
        />
        <div className="inviteCopy">
          <h2 id="invite-title">Lật thẻ Noel, rinh quà!</h2>
          <p>
            Ghép đủ 6 cặp hình để nhận <b>50 điểm</b> và đổi ngay mã giảm{' '}
            <b>10.000 đ</b> khi mua sách.
          </p>
          <button
            className="primary"
            onClick={() => {
              ref.current.close()
              start()
            }}
          >
            Chơi ngay <ArrowRight size={19} />
          </button>
          <button className="later" onClick={() => ref.current.close()}>
            Để sau
          </button>
        </div>
      </div>
    </dialog>
  )
}

const faces = [
  'Hộp quà',
  'Ngôi sao',
  'Cây thông',
  'Tất Noel',
  'Chim cánh cụt',
  'Quyển sách',
]
function shuffle() {
  const deck = faces.flatMap((_, i) => [i, i])
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[deck[i], deck[j]] = [deck[j], deck[i]]
  }
  return deck
}
export function Game({ account }) {
  const { points, update } = account
  const [deck, setDeck] = useState(shuffle)
  const [up, flip] = useState([]),
    [found, match] = useState([]),
    [moves, setMoves] = useState(0)
  const won = found.length === faces.length
  useEffect(() => {
    if (up.length !== 2) return
    const t = setTimeout(() => flip([]), 840)
    return () => clearTimeout(t)
  }, [up])
  function turn(i) {
    if (up.includes(i) || up.length === 2 || found.includes(deck[i])) return
    if (up.length === 0) {
      flip([i])
      return
    }
    setMoves(moves + 1)
    if (deck[up[0]] !== deck[i]) {
      flip([...up, i])
      return
    }
    flip([])
    match([...found, deck[i]])
    if (found.length === faces.length - 1) {
      const entry = {
        time: Date.now(),
        delta: 50,
        label: 'Lật thẻ Noel · ' + (moves + 1) + ' lượt',
      }
      update((prev) => ({ ledger: [entry, ...prev.ledger] }))
    }
  }
  function restart() {
    flip([])
    match([])
    setDeck(shuffle())
    setMoves(0)
  }
  return (
    <section className="play">
      <div className="playArt">
        <img src="./penguin.webp" alt="" />
        <div>
          <h1>Lật thẻ Noel</h1>
          <p>
            Lật hai thẻ mỗi lượt. Ghép đủ 6 cặp hình giống nhau để nhận 50 điểm.
          </p>
          <a href="#rewards">
            <Coins /> {points} điểm{' '}
            <span>
              Đổi quà <ArrowRight size={16} />
            </span>
          </a>
        </div>
      </div>
      <div className="tabletop">
        <div className="gameStatus">
          <b aria-live="polite">{found.length}/6 cặp</b>
          <span>{moves} lượt lật</span>
          <button className="inline" onClick={restart}>
            <RotateCcw size={16} />
            Chơi lại
          </button>
        </div>
        {won ? (
          <div className="win" role="status">
            <div className="mascot" />
            <h2>Bạn đã ghép đủ 6 cặp!</h2>
            <strong>+50 điểm</strong>
            <p>Bạn đang có {points} điểm thưởng.</p>
            <a href="#rewards" className="primary">
              <Gift size={18} />
              Đổi quà ngay
            </a>
          </div>
        ) : (
          <div className="deck">
            {deck.map((face, i) => {
              const paired = found.includes(face),
                shown = paired || up.includes(i)
              return (
                <button
                  key={i}
                  aria-label={
                    'Thẻ ' +
                    (i + 1) +
                    (shown ? ' · ' + faces[face] : '') +
                    (paired ? ' · Đã ghép' : '')
                  }
                  className={shown ? 'revealed' : ''}
                  onClick={() => turn(i)}
                  disabled={paired || up.length === 2 || shown}
                >
                  {shown ? (
                    <span
                      style={{
                        backgroundPosition:
                          (face % 3) * 50 +
                          '% ' +
                          Math.floor(face / 3) * 100 +
                          '%',
                      }}
                    />
                  ) : (
                    <Snowflake />
                  )}
                  {paired && <Check className="paired" />}
                </button>
              )
            })}
          </div>
        )}
      </div>
    </section>
  )
}
const offers = [
  { cost: 50, value: 10000 },
  { cost: 100, value: 25000 },
  { cost: 150, value: 40000 },
]
export function Rewards({ account }) {
  const { member, update, points } = account
  const [gift, setGift] = useState(null),
    [issued, setIssued] = useState('')
  function redeem() {
    if (!gift || points < gift.cost) return
    const code = 'QUA' + crypto.randomUUID().slice(0, 8).toUpperCase()
    const entry = {
      time: Date.now(),
      delta: -gift.cost,
      label: 'Đổi mã giảm ' + money(gift.value),
      code,
      value: gift.value,
    }
    update((prev) => ({ ledger: [entry, ...prev.ledger] }))
    setIssued(code)
    setGift(null)
  }
  return (
    <>
      <div className="pointsBox">
        <div>
          <small>Điểm khả dụng</small>
          <strong>{points} điểm</strong>
        </div>
        <a href="#game" className="primary">
          Chơi tích điểm
        </a>
      </div>
      <h3>Đổi điểm lấy mã giảm giá</h3>
      <p>
        Mỗi mã dùng một lần cho đơn từ mệnh giá của mã, áp dụng cả ebook và sách
        giấy.
      </p>
      <div className="offers">
        {offers.map((o) => (
          <div key={o.cost}>
            <Gift />
            <strong>{money(o.value)}</strong>
            <span>{o.cost} điểm</span>
            <button
              disabled={o.cost > points}
              onClick={() => {
                setGift(o)
                setIssued('')
              }}
              className="secondary"
            >
              Đổi quà
            </button>
          </div>
        ))}
      </div>
      {gift && (
        <div className="prompt">
          Dùng {gift.cost} điểm để đổi mã giảm {money(gift.value)}?
          <div>
            <button onClick={() => setGift(null)}>Hủy</button>
            <button className="primary" onClick={redeem}>
              Xác nhận đổi
            </button>
          </div>
        </div>
      )}
      {issued && (
        <div className="prompt" role="status">
          Đã đổi mã {issued}.{' '}
          <a className="accent" href="#vouchers">
            Mở ví ưu đãi
          </a>
        </div>
      )}
      <h3>Lịch sử điểm</h3>
      {member.ledger.length === 0 && (
        <p>Chơi một ván để nhận 50 điểm đầu tiên.</p>
      )}
      {member.ledger.map((e, i) => (
        <div className="line" key={i}>
          <div>
            {e.label}
            <small>{new Date(e.time).toLocaleString('vi-VN')}</small>
          </div>
          <b className={e.delta > 0 ? 'positive' : 'danger'}>
            {e.delta > 0 ? '+' : ''}
            {e.delta} điểm
          </b>
        </div>
      ))}
    </>
  )
}
