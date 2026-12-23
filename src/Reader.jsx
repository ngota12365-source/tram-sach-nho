import { ShelfCover } from './ShelfCover'
import React, { useState, useEffect } from 'react'
import {
  ArrowLeft,
  Bookmark,
  Moon,
  Sun,
  List,
  ChevronLeft,
  ChevronRight,
  LockKeyhole,
  LibraryBig,
} from 'lucide-react'
import { editions, pendingLabel, timing } from './access'

export function Reader({ id, account, owned, pending }) {
  const book = owned.includes(id) && editions.find((b) => b.id === id)
  if (!book)
    return (
      <div className="panel empty lockedBook">
        <LockKeyhole />
        <h2>
          {pending.includes(id) ? pendingLabel : 'Ebook chưa được mở khóa'}
        </h2>
        {pending.includes(id) && <p>{timing}</p>}
        <a
          className="primary"
          href={pending.includes(id) ? '#orders' : '#library'}
        >
          {pending.includes(id) ? 'Xem đơn hàng' : 'Thư viện ebook'}
        </a>
      </div>
    )
  return <Reading book={book} account={account} />
}

function Reading({ book, account }) {
  const { id, pages, title, cover, type } = book
  const { member, update, setProgress } = account
  const { progress, bookmarks = {}, readerSize = 21, night = false } = member
  const [menu, setMenu] = useState(false)
  const page = Math.min(progress[id] ?? 0, pages.length - 1)
  const marks = bookmarks[id] || []
  const marked = marks.includes(page)
  const last = page === pages.length - 1
  const [heading, body] = pages[page]
  function move(n) {
    if (n < 0 || n >= pages.length) return
    setProgress((prev) => ({ ...prev, [id]: n }))
    setMenu(false)
    window.scrollTo(0, 0)
  }
  function toggle() {
    update({
      bookmarks: {
        ...bookmarks,
        [id]: marked ? marks.filter((n) => n !== page) : [...marks, page],
      },
    })
  }
  useEffect(() => {
    if (progress[id] == null) setProgress((prev) => ({ ...prev, [id]: 0 }))
    function key(e) {
      if (e.altKey || e.ctrlKey || e.metaKey) return
      if (e.key === 'ArrowLeft') move(page - 1)
      if (e.key === 'ArrowRight') move(page + 1)
      if (e.key === 'Escape') setMenu(false)
    }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  }, [page, id])
  return (
    <div className={'readingRoom' + (night ? ' night' : '')}>
      <div className="readBar">
        <a href="#library" aria-label="Về thư viện">
          <ArrowLeft />
          <span>Thư viện</span>
        </a>
        <button
          className="tocButton"
          aria-label="Mục lục"
          aria-expanded={menu}
          onClick={() => setMenu(!menu)}
        >
          <List />
        </button>
        <strong>{title}</strong>
        <button
          aria-label="Giảm cỡ chữ"
          disabled={readerSize <= 17}
          onClick={() => update({ readerSize: readerSize - 2 })}
        >
          A−
        </button>
        <button
          aria-label="Tăng cỡ chữ"
          disabled={readerSize >= 31}
          onClick={() => update({ readerSize: readerSize + 2 })}
        >
          A+
        </button>
        <button
          aria-label={night ? 'Chế độ sáng' : 'Chế độ tối'}
          onClick={() => update({ night: !night })}
        >
          {night ? <Sun /> : <Moon />}
        </button>
        <button
          aria-label="Đánh dấu trang"
          aria-pressed={marked}
          onClick={toggle}
        >
          <Bookmark fill={marked ? 'currentColor' : 'none'} />
        </button>
      </div>
      {account.failed && (
        <p role="alert">Trình duyệt không lưu được tiến độ đọc.</p>
      )}
      <div className="readingDesk">
        <aside className={menu ? 'expanded' : ''}>
          <ShelfCover src={cover} alt="" />
          <h2>{title}</h2>
          <small>{type} · Trạm Sách Nhỏ</small>
          <nav aria-label="Mục lục">
            <b>Mục lục</b>
            {pages.map(([label], n) => (
              <button
                key={n}
                onClick={() => move(n)}
                aria-current={page === n ? 'page' : undefined}
              >
                <span>{String(n + 1).padStart(2, '0')}</span>
                {label}
                {marks.includes(n) && (
                  <Bookmark size={14} fill="currentColor" />
                )}
              </button>
            ))}
          </nav>
        </aside>
        <div className="paper">
          <article aria-live="polite">
            <div className="folio">
              {type} &nbsp; / &nbsp; {String(page + 1).padStart(2, '0')}
            </div>
            <h1>{heading}</h1>
            <div className="prose" style={{ fontSize: readerSize }}>
              {body.split('\n').map((p, n) => (
                <p key={n}>{p}</p>
              ))}
            </div>
          </article>
          <div className="pageNav">
            <progress value={page + 1} max={pages.length} />
            <button
              aria-label="Trang trước"
              disabled={!page}
              onClick={() => move(page - 1)}
            >
              <ChevronLeft />
              Trước
            </button>
            <span>
              Trang {page + 1} / {pages.length}
            </span>
            {last ? (
              <a href="#library">
                Thư viện
                <LibraryBig />
              </a>
            ) : (
              <button aria-label="Trang sau" onClick={() => move(page + 1)}>
                Tiếp
                <ChevronRight />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
