import React, { useEffect, useId, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Check, Search, X } from 'lucide-react'
import './locations.css'
// Địa Chỉ Việt, CC BY 4.0. See README for source and transformations.
import locations from './locations.json'

const cities = Object.keys(locations)
const normalize = text => (text || '').trim().normalize('NFD').replace(/\p{M}/gu, '')
  .toLowerCase().replace(/đ/g, 'd').replace(/\s+/g, ' ')

function match(options, value, prefix) {
  if (options.includes(value)) return value
  const key = normalize(value).replace(prefix, '')
  if (!key) return ''
  const matches = options.filter(name => normalize(name).replace(prefix, '') === key)
  return matches.length === 1 ? matches[0] : ''
}

export function savedCity(address) {
  return match(cities, address?.city, /^(tinh|thanh pho|tp\.?)\s+/)
}

function LocationSelect({ label, name, value, options, onSelect, placeholder, autoComplete }) {
  const id = useId()
  const dialog = useRef(null)
  const input = useRef(null)
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const key = normalize(query).replace(/\s/g, '')
  const results = open ? options.filter(option => normalize(option).replace(/\s/g, '').includes(key)) : []
  const disabled = !options.length
  useEffect(() => {
    const viewport = window.visualViewport
    if (!open || !viewport) return
    const panel = dialog.current
    function fit() {
      panel.style.setProperty('--viewport-height', viewport.height + 'px')
      panel.style.setProperty('--viewport-top', viewport.offsetTop + 'px')
    }
    fit()
    viewport.addEventListener('resize', fit)
    viewport.addEventListener('scroll', fit)
    return () => {
      viewport.removeEventListener('resize', fit)
      viewport.removeEventListener('scroll', fit)
    }
  }, [open])
  function choose(option) {
    if (option !== value) onSelect(option)
    dialog.current.close()
  }
  function navigate(e) {
    if (e.nativeEvent.isComposing) return
    if (e.key === 'Escape') {
      e.preventDefault()
      dialog.current.close()
      return
    }
    if (!results.length) return
    if (e.key === 'Enter') {
      e.preventDefault()
      choose(results[active])
    } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault()
      const next = (active + (e.key === 'ArrowDown' ? 1 : -1) + results.length) % results.length
      setActive(next)
      document.getElementById(id + '-' + next)?.scrollIntoView({block:'nearest'})
    }
  }
  return (
    <>
      <div className="locationField">
        <label htmlFor={id}>{label}</label>
        <span className="locationRow">
          <select id={id} name={name} required disabled={disabled} value={value}
            onChange={e => onSelect(e.target.value)} autoComplete={autoComplete}>
            <option value="" disabled>{placeholder}</option>
            {options.map(option => <option key={option}>{option}</option>)}
          </select>
          <button type="button" className="locationFind" aria-label={'Tìm ' + label.toLowerCase()}
            aria-haspopup="dialog" disabled={disabled} onClick={() => {
              setOpen(true)
              dialog.current.showModal()
              input.current.focus({preventScroll:true})
            }}>
            <Search size={18}/> Tìm
          </button>
        </span>
      </div>
      {createPortal(
        <dialog ref={dialog} className="locationDialog" aria-labelledby={id+'-title'}
          onClose={() => { setOpen(false); setQuery(''); setActive(0) }}
          onClick={e => { if (e.target === dialog.current) dialog.current.close() }}>
          <div className="locationBox">
            <div className="between">
              <strong id={id+'-title'}>{placeholder}</strong>
              <button type="button" aria-label="Đóng" onClick={() => dialog.current.close()}><X size={21}/></button>
            </div>
            <div className="locationQuery">
              <Search size={20}/>
              <input ref={input} type="search" autoComplete="off" role="combobox"
                aria-label={'Tìm ' + label.toLowerCase()} aria-expanded={open}
                aria-controls={id+'-list'} aria-activedescendant={results[active] ? id+'-'+active : undefined}
                placeholder="Nhập tên có dấu hoặc không dấu" value={query}
                onKeyDown={navigate} onChange={e => {
                  setQuery(e.target.value)
                  setActive(0)
                  document.getElementById(id+'-list').scrollTop = 0
                }}/>
            </div>
            <div id={id+'-list'} role="listbox" aria-label={label} className="locationResults">
              {results.map((option, index) => (
                <button type="button" key={option} id={id+'-'+index} role="option"
                  tabIndex={-1} aria-selected={option === value} className={index === active ? 'current' : ''}
                  onMouseDown={e => e.preventDefault()} onClick={() => choose(option)}>
                  {option}{option === value && <Check size={18}/>}
                </button>
              ))}
            </div>
            {open && !results.length && <p role="status">Không tìm thấy địa danh. Hãy thử tên khác.</p>}
          </div>
        </dialog>, document.body)}
    </>
  )
}

export function LocationFields({ address, city: selected, onCityChange }) {
  const [localCity, setLocalCity] = useState(() => savedCity(address))
  const city = selected ?? localCity
  const wards = locations[city] || []
  const [ward, setWard] = useState(() => match(wards, address?.ward, /^(phuong|xa|dac khu|p\.|x\.)\s+/))
  function changeCity(next) {
    setWard('')
    if (onCityChange) onCityChange(next)
    else setLocalCity(next)
  }
  return (
    <>
      <LocationSelect label="Tỉnh/Thành phố" name="city" value={city} options={cities}
        onSelect={changeCity} autoComplete="address-level1" placeholder="Chọn tỉnh/thành phố"/>
      <LocationSelect label="Phường/Xã" name="ward" value={ward} options={wards}
        onSelect={setWard} autoComplete="address-level2"
        placeholder={city ? 'Chọn phường/xã, đặc khu' : 'Chọn tỉnh/thành phố trước'}/>
    </>
  )
}
