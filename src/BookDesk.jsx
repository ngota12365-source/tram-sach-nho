import React, { useEffect, useRef, useState } from 'react'
import { BookOpen, RotateCcw, Sparkles, Volume2, VolumeX } from 'lucide-react'
import { books } from './data'
import DeskArt, { DeskPaint } from './DeskArt'
import { items, recommend } from './deskRules'
import './bookDesk.css'

// Item, rotation, horizontal and vertical offsets, size.
const layout = [
  [1,-14,0,6,89],[3,4,0,-3,97],[4,12,2,1,88],[5,-12,1,7,92],[6,-6,1,2,94],[7,13,0,6,79],
  [8,7,-4,4,83],[9,-14,-6,-6,77],[10,-13,-6,3,86],[11,6,-6,5,89],[2,3,-4,1,94],[12,10,0,5,84],
  [13,8,3,-4,89],[14,9,0,-1,91],[15,-17,1,-6,77],[16,7,0,-4,86],[17,-5,0,-5,96],[18,12,-2,-3,92],
]

// Short filtered noise for a soft tap or paper rustle. Only start on explicit opt-in.
function sound(ctx, paper = false) {
  if (!ctx || ctx.state === 'closed') return
  const duration = paper ? .32 : .11
  const buffer = ctx.createBuffer(1, Math.floor(ctx.sampleRate * duration), ctx.sampleRate)
  const samples = buffer.getChannelData(0)
  for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1
  const source = ctx.createBufferSource(), filter = ctx.createBiquadFilter(), gain = ctx.createGain()
  source.buffer = buffer
  filter.type = 'bandpass'
  filter.frequency.value = paper ? 2200 : 850
  filter.Q.value = paper ? .7 : 3
  const now = ctx.currentTime
  gain.gain.setValueAtTime(0,now)
  gain.gain.linearRampToValueAtTime(paper ? .08 : .24,now + (paper ? .08 : .006))
  gain.gain.exponentialRampToValueAtTime(.0001,now + duration)
  source.connect(filter).connect(gain).connect(ctx.destination)
  source.start()
}

export default function BookDesk({ renderBook }) {
  const [picked, setPicked] = useState([])
  const [thread, setThread] = useState('')
  const [results, setResults] = useState(false)
  const [enabled, setEnabled] = useState(false)
  const desk = useRef(null), audio = useRef(null), heading = useRef(null)
  const section = useRef(null)
  const available = window.AudioContext || window.webkitAudioContext
  useEffect(() => {
    // Move the floating shortcuts only while they would overlap the desk.
    const root = section.current
    let observer
    function watchShortcuts() {
      observer?.disconnect()
      const strip = window.innerWidth <= 700 ? 130 : 170
      observer = new IntersectionObserver(([entry]) => {
        root.classList.toggle('deskInView',entry.isIntersecting)
      }, {rootMargin: '-' + Math.max(0,window.innerHeight-strip) + 'px 0px 0px 0px'})
      observer.observe(root)
    }
    watchShortcuts()
    window.addEventListener('resize',watchShortcuts)
    return () => {
      observer.disconnect()
      window.removeEventListener('resize',watchShortcuts)
    }
  },[])
  useEffect(() => () => { audio.current?.close() }, [])
  function toggle() {
    if (audio.current) {
      audio.current.close()
      audio.current = null
      setEnabled(false)
    } else {
      audio.current = new available()
      audio.current.resume()
      sound(audio.current)
      setEnabled(true)
    }
  }
  function lamp(e) {
    const area = e.currentTarget, box = area.getBoundingClientRect()
    area.style.setProperty('--lamp-x', e.clientX - box.left + 'px')
    area.style.setProperty('--lamp-y', e.clientY - box.top + 'px')
  }
  function select(id) {
    if (picked.length === 2) return
    sound(audio.current)
    setPicked(picked.includes(id) ? [] : [...picked,id])
  }
  useEffect(() => {
    if (picked.length !== 2 || results) return
    const board = desk.current
    function connect() {
      const box = board.getBoundingClientRect()
      const [[x,y],[u,v]] = picked.map(id => {
        const r = board.querySelector('[data-item="' + id + '"]').getBoundingClientRect()
        return [100*(r.left+r.width/2-box.left)/box.width,100*(r.top+r.height/2-box.top)/box.height]
      })
      setThread('M'+x+' '+y+' Q'+((x+u)/2+4)+' '+((y+v)/2+12)+' '+u+' '+v)
    }
    connect()
    const observer = new ResizeObserver(connect)
    observer.observe(board)
    const timer = setTimeout(() => {
      sound(audio.current,true)
      setResults(true)
    },window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 760)
    return () => { observer.disconnect(); clearTimeout(timer) }
  },[picked,results])
  useEffect(() => {
    if (results) {
      heading.current.focus({preventScroll:true})
      const box = section.current.getBoundingClientRect()
      if (box.top < 0 || box.top > window.innerHeight / 3) {
        section.current.scrollIntoView({block:'start',behavior:'instant'})
      }
    }
  },[results])
  const choices = picked.map(id=>items[id-1]).join(' + ')
  const Speaker = enabled ? Volume2 : VolumeX
  return <section className="bookDesk" ref={section} aria-label="Bàn sách duyên lành">
    {available && <button className="deskAudio" title={enabled?'Tắt âm thanh':'Bật âm thanh'}
      aria-label="Âm thanh trò chơi" aria-pressed={enabled} onClick={toggle}><Speaker size={19}/></button>}
    {results ? <>
      <div className="deskResultHead">
        <div>
          <h2 ref={heading} tabIndex={-1}>Bốn cuốn sách dành cho bạn</h2>
          <p><Sparkles size={15}/> {choices}</p>
        </div>
        <button onClick={() => {
          setPicked([]); setThread(''); setResults(false)
          requestAnimationFrame(()=>desk.current?.querySelector('button')?.focus({preventScroll:true}))
        }}><RotateCcw size={16}/> Chọn lại</button>
      </div>
      <div className="deskBooks">
        {recommend(books,picked).map(({book,label},i)=>
          <div className="deskPick" key={book.code} style={{animationDelay:i*105+'ms'}}>
            {renderBook(book)}
            <span><b data-perfect={label==='Khớp trọn vẹn'}>{label}</b></span>
          </div>)}
      </div>
    </> : <div className="deskLayout">
      <div className="deskNote">
        <div aria-hidden="true"><BookOpen size={38} strokeWidth={1.4}/></div>
        <h2>Bàn sách duyên lành</h2>
        <p>Chạm hai món bạn thích để tìm bốn cuốn sách hợp gu.</p>
        <div className="deskHint" role="status">{choices || 'Chọn món đầu tiên'}</div>
      </div>
      <div className="deskWood" ref={desk} onPointerDown={lamp}
        onPointerMove={e=>{if(e.pointerType==='mouse')lamp(e)}}>
        <DeskPaint/>
        {thread && <svg className="deskThread" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <path d={thread} pathLength="1" vectorEffect="non-scaling-stroke"/>
        </svg>}
        {layout.map(([id,r,x,y,size],i)=>
          <button className="deskItem" key={id} data-item={id} aria-label={items[id-1]} title={items[id-1]}
            aria-pressed={picked.includes(id)} onClick={()=>select(id)}
            style={{'--tilt':r+'deg','--x':x+'%','--y':y+'%','--art':size+'%','--lag':-i*.47+'s'}}>
            <DeskArt id={id}/>
            {picked.includes(id) && <i aria-hidden="true">✦</i>}
          </button>)}
      </div>
    </div>}
  </section>
}
