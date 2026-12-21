import React, { useState } from 'react'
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

export function LocationFields({ address, city: selected, onCityChange }) {
  const [localCity, setLocalCity] = useState(() => savedCity(address))
  const city = selected ?? localCity
  const wards = locations[city] || []
  const [ward, setWard] = useState(() => match(wards, address?.ward, /^(phuong|xa|dac khu|p\.|x\.)\s+/))
  function changeCity(e) {
    const next = e.target.value
    setWard('')
    if (onCityChange) onCityChange(next)
    else setLocalCity(next)
  }
  return (
    <>
      <label>
        Tỉnh/Thành phố
        <select name="city" required value={city} onChange={changeCity} autoComplete="address-level1">
          <option value="" disabled>Chọn tỉnh/thành phố</option>
          {cities.map(name => <option key={name}>{name}</option>)}
        </select>
      </label>
      <label>
        Phường/Xã
        <select name="ward" required disabled={!city} value={ward}
          onChange={e => setWard(e.target.value)} autoComplete="address-level2">
          <option value="" disabled>{city ? 'Chọn phường/xã, đặc khu' : 'Chọn tỉnh/thành phố trước'}</option>
          {wards.map(name => <option key={name}>{name}</option>)}
        </select>
      </label>
    </>
  )
}
