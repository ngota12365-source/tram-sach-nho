import React, { useEffect, useRef, useState } from 'react'
import { Snowflake } from 'lucide-react'

const preference = 'tram.snow'
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')

export function Snowfall({ quiet }) {
  const canvas = useRef(null)
  const [enabled, setEnabled] = useState(() => {
    try { return !reduced.matches && localStorage.getItem(preference) !== 'off' }
    catch { return !reduced.matches }
  })
  useEffect(() => {
    const reduce = () => { if (reduced.matches) setEnabled(false) }
    reduced.addEventListener('change', reduce)
    return () => reduced.removeEventListener('change', reduce)
  }, [])
  useEffect(() => {
    document.body.classList.toggle('snowOff', !enabled)
    return () => document.body.classList.remove('snowOff')
  }, [enabled])

  useEffect(() => {
    if (!enabled || quiet) return
    const el = canvas.current
    const ctx = el.getContext('2d')
    if (!ctx) return
    const scene = document.querySelector('.winterScene')
    let width, height, particles, frame, wake, last = 0, wind = 0, previous = window.scrollY
    function resize() {
      width = el.width = el.clientWidth
      height = el.height = el.clientHeight
      const count = width < 760 ? 22 : Math.min(80, Math.round(width / 20))
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width, y: Math.random() * height,
        radius: 1 + Math.random() * 1.9, phase: Math.random() * 6.28,
      }))
    }
    function draw(time) {
      frame = requestAnimationFrame(draw)
      if (time - last < 32) return
      const dt = Math.min(65, time - last) / 1000
      last = time
      ctx.clearRect(0, 0, width, height)
      ctx.fillStyle = '#fff'
      ctx.strokeStyle = 'rgba(37,94,79,.36)'
      ctx.lineWidth = .8
      wind *= 0.92
      for (const f of particles) {
        f.y += (16 + f.radius * 13 + Math.abs(wind) * .35) * dt
        f.x += (Math.sin(time / 1450 + f.phase) * 13 + wind) * dt
        if (f.y > height + 4) { f.y = -4; f.x = Math.random() * width }
        if (f.x < -4) f.x = width + 4
        if (f.x > width + 4) f.x = -4
        ctx.globalAlpha = (.32 + f.radius * .14) * (f.x < width * .12 || f.x > width * .88 ? 1 : .68)
        ctx.beginPath()
        ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2)
        ctx.fill()
        ctx.stroke()
      }
    }
    function melt() {
      scene.classList.add('melting')
      clearTimeout(wake)
      wake = setTimeout(() => scene.classList.remove('melting'), 650)
    }
    function slide(e) {
      if (e.target.matches('.rail, .related .grid')) melt()
    }
    function scroll() {
      const delta = window.scrollY - previous
      previous = window.scrollY
      if (!delta) return
      wind = Math.max(-70, Math.min(70, wind + delta * .5))
      melt()
    }
    function visibility() {
      cancelAnimationFrame(frame)
      if (!document.hidden && !document.querySelector('dialog[open]')) frame = requestAnimationFrame(draw)
    }
    const dialogs = new MutationObserver(records => {
      if (records.some(r => r.type === 'attributes' ||
        [...r.removedNodes].some(n => n.nodeName === 'DIALOG'))) visibility()
    })
    dialogs.observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ['open'] })
    resize()
    visibility()
    window.addEventListener('resize', resize)
    window.addEventListener('scroll', scroll, { passive: true })
    scene.addEventListener('scroll', slide, { capture: true, passive: true })
    document.addEventListener('visibilitychange', visibility)
    return () => {
      cancelAnimationFrame(frame)
      clearTimeout(wake)
      dialogs.disconnect()
      scene.classList.remove('melting')
      window.removeEventListener('resize', resize)
      window.removeEventListener('scroll', scroll)
      scene.removeEventListener('scroll', slide, true)
      document.removeEventListener('visibilitychange', visibility)
    }
  }, [enabled, quiet])
  return (
    <>
      <button className="snowSwitch" aria-pressed={enabled} aria-label="Hiệu ứng tuyết"
        title={enabled ? 'Tắt tuyết' : 'Bật tuyết'} onClick={() => {
          try { localStorage.setItem(preference, enabled ? 'off' : 'on') } catch { /* Session only */ }
          setEnabled(!enabled)
        }}>
        <Snowflake size={19} />
      </button>
      {enabled && !quiet && <canvas ref={canvas} className="snowfall" aria-hidden="true" />}
    </>
  )
}
