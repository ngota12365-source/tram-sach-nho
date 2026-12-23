import React from 'react'

// Visible bounds of covers with white margins, measured on a 200 × 200 grid.
const coverBounds = {
  VH001: [36, 0, 164, 200], VH002: [38, 3, 162, 197],
  VH003: [32, 0, 168, 200], VH004: [34, 0, 166, 200],
  VH005: [28, 3, 172, 197], KT001: [35, 10, 165, 183],
  KT003: [36, 0, 164, 200], KT004: [43, 8, 157, 193],
  KT006: [36, 0, 164, 200], TL002: [42, 4, 157, 197],
  TL003: [35, 0, 165, 200], TL004: [41, 10, 159, 190],
  TL005: [36, 3, 164, 197], TL006: [37, 0, 164, 200],
  TN002: [40, 3, 160, 197], TN004: [33, 7, 167, 192],
  TN006: [21, 2, 179, 198], TH001: [32, 0, 168, 200],
  TH004: [35, 2, 165, 198], TH006: [36, 2, 164, 198],
}

export function ShelfCover({ src, alt = "", className = "" }) {
  const bounds = coverBounds[src?.split('/').pop().split('.')[0]]
  let style
  if (bounds) {
    const [left, top, right, bottom] = bounds
    style = {
      '--ratio': (right - left) / (bottom - top),
      clipPath: `inset(${top / 2}% ${(200 - right) / 2}% ${(200 - bottom) / 2}% ${left / 2}%)`,
      '--scale': 200 / (bottom - top),
      translate: `${(200 - left - right) / 4}% ${(200 - top - bottom) / 4}%`,
    }
  }
  return <picture className={"shelfCover " + className}><img src={src} style={style} alt={alt} /></picture>
}
