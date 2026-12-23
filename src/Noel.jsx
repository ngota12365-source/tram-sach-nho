import React from 'react'

function WinterFriend({ deer }) {
  return (
    <svg className="winterFriend" viewBox="0 0 120 160" stroke="#68382b" strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round">
      <g fill="none" strokeWidth="6">
        {deer ? (
          <path d="M31 58Q10 46 14 18M13 34L4 27M16 42L26 30M89 58Q110 46 106 18M107 34L116 27M104 42L94 30"/>
        ) : (
          <>
            <path d="M38 114L10 96M17 100L18 89"/>
            <path className="waving" d="M85 115L105 93L104 82M105 93L114 88"/>
          </>
        )}
      </g>
      <ellipse cx="60" cy="149" rx="44" ry="5" fill="#29412b" opacity=".12" stroke="none"/>
      <ellipse cx="60" cy="117" rx="33" ry="32" fill={deer ? '#bc6938' : '#e0f3f2'}/>
      <ellipse cx="60" cy="122" rx="23" ry="22" fill={deer ? '#ffe5b6' : 'white'} stroke="none"/>
      {deer ? (
        <>
          <path fill="#bc6938" d="M32 59Q18 43 3 53Q6 77 31 72M88 59Q102 43 117 53Q114 77 89 72"/>
          <path fill="#ef9b7c" stroke="none" d="M26 65L11 58Q16 68 26 65M94 65L109 58Q104 68 94 65"/>
          <g fill="#68382b">
            <ellipse cx="36" cy="141" rx="12" ry="10"/>
            <ellipse cx="84" cy="141" rx="12" ry="10"/>
          </g>
        </>
      ) : <path strokeWidth="7" d="M60 119h.1M60 134h.1"/>}
      <g fill={deer ? '#168363' : '#df3940'}>
        <path d="M75 96Q92 99 96 127L82 131L69 104Z"/>
        <path d="M32 85Q22 99 34 105Q60 115 86 105Q98 99 88 85Z"/>
        <path stroke="#ffe8a4" strokeWidth="4" d="M40 94l-3 9M50 97l-2 9M84 120l9 -3"/>
      </g>
      <ellipse cx="60" cy="68" rx="38" ry="31" fill={deer ? '#e7a360' : '#fff'}/>
      <g fill="#ff9584" stroke="none">
        <ellipse cx="34" cy="78" rx="7" ry="4"/><ellipse cx="86" cy="78" rx="7" ry="4"/>
      </g>
      {deer && <ellipse cx="60" cy="83" rx="20" ry="14" stroke="none" fill="#ffebca"/>}
      <g fill="#422e2b" stroke="none" className="winterEyes">
        {[43,77].map(x => <g key={x}><ellipse cx={x} cy="68" rx="4" ry="5.5"/><circle cx={x+1} cy="66" r="1.6" fill="#fff"/></g>)}
      </g>
      <path fill="none" d="M53 86Q60 93 67 86"/>
      {deer ? <><ellipse cx="60" cy="77" rx="10" ry="7" fill="#ed3844"/><path d="M55 75l3 -1" stroke="#fff"/></> :
        <path fill="#ff912c" d="M57 73Q52 78 58 81L73 76Z"/>}
      <g transform={deer ? 'translate(120 0) scale(-1 1)' : undefined}>
        <path fill="#d7333e" d="M27 44Q33 7 63 10Q90 10 100 35L79 27L90 48Z"/>
        <path fill="#ff6253" stroke="none" d="M36 35Q45 13 62 15Q49 24 49 34Z"/>
        <path fill="#fff9ed" d="M23 44Q23 37 32 36Q64 31 92 44Q101 48 94 59Q59 47 27 53Q20 53 23 44Z"/>
        <circle cx="99" cy="34" r="10" fill="#fff9ed"/>
      </g>
    </svg>
  )
}

export function ChristmasEdges() {
  return ['left', 'right'].map(side => (
    <div key={side} className={'winterEdge ' + side} aria-hidden="true">
      <Baubles />
      <WinterFriend deer={side === 'right'} />
      <Pines />
    </div>
  ))
}

function Glint({ x, y, size = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      <path className="glint" fill="#efa723" d="M0-7Q1-1 6 0Q1 1 0 7Q-1 1-6 0Q-1-1 0-7" />
    </g>
  )
}

export function Baubles() {
  return (
    <svg className="noel baubles" aria-hidden="true" viewBox="0 0 106 56">
      <Glint x={7} y={30} size={0.7} />
      <Glint x={36} y={15} />
      <Glint x={74} y={39} size={0.85} />
      <Glint x={99} y={13} size={0.55} />
      {[[22, 25, 9, '#148464'], [54, 35, 14, '#e32437'], [86, 21, 10, '#f4aa24']].map(
        ([x, y, r, color]) => (
          <g key={x} className="bauble" style={{transformOrigin: x+'px 0px'}}>
            <path d={`M${x} 0V${y-r}`} stroke="#c99740" strokeWidth="1.3"/>
            <rect x={x-4} y={y-r-4} width="8" height="6" rx="1.5" fill="#dca541"/>
            <circle cx={x} cy={y} r={r} fill={color} />
            <g transform={`translate(${x} ${y}) scale(${r/12})`}>
              <path fill="#66140e" opacity=".15" d="M-10 6A12 12 0 0 0 7-9.7Q12 7-10 6"/>
              <path d="M-7-4Q-6-6-4-7" fill="none" stroke="white" opacity=".85" strokeWidth="2.2" strokeLinecap="round"/>
              <path d="M-11 0Q0 6 11 0" fill="none" stroke="#fff1c9" strokeWidth="2.4" strokeDasharray={r===14?'2 2':undefined}/>
            </g>
          </g>
        )
      )}
    </svg>
  )
}

export function Pines() {
  return (
    <svg className="noel pines" aria-hidden="true" viewBox="0 0 106 56">
      <Glint x={10} y={27} size={0.8} />
      <Glint x={33} y={13} size={0.6} />
      <Glint x={79} y={18} />
      <Glint x={96} y={36} size={0.7} />
      <ellipse cx="52" cy="52" rx="42" ry="3" fill="#b53e28" opacity=".1" />
      {[[29,0.64],[74,0.55],[52,1]].map(([x,scale])=>(
        <g key={x} transform={`translate(${x} 52) scale(${scale})`}>
          <rect x="-3" y="-10" width="6" height="10" rx="1" fill="#9d4925"/>
          <path d="M0-32L-18-6Q0-2 18-6Z" fill="#076450" />
          <path d="M0-40L-15-17Q0-13 15-17Z" fill="#10836b" />
          <path d="M0-45L-11-27Q0-24 11-27Z" fill="#28a376" />
          <circle cx="2" cy="-32" r="2" fill="#ffe19e"/>
          <circle cx="-5" cy="-21" r="2.6" fill="#ff5850"/>
          <circle cx="7" cy="-12" r="2.4" fill="#ffcb51"/>
        </g>
      ))}
      <path fill="#ffb11f" d="M52 0l2 5 6 .6-4.5 3.8 1.4 5.6-4.9-3-4.9 3 1.4-5.6L44 5.6l6-.6Z"/>
      <rect x="26" y="40" width="15" height="13" rx="2" fill="#ce1c30"/>
      <rect x="24" y="38" width="19" height="5" rx="1" fill="#f63842"/>
      <path stroke="#ffda73" strokeWidth="3" d="M33.5 38V53"/>
      <path stroke="#ec9a18" strokeWidth="1.8" fill="none" d="M34 38Q24 36 29 33Q32 31 34 38Q36 30 39 33Q42 37 34 38"/>
    </svg>
  )
}

export function Lights() {
  return (
    <svg className="noel lights" aria-hidden="true" viewBox="0 0 180 46">
      <path d="M1 1Q46 38 90 1Q134 38 179 1" stroke="#317261" strokeWidth="2" fill="none"/>
      {[[14,10,24],[35,19,12],[56,19,-9],[77,10,-22],[103,10,24],[124,19,9],[145,19,-12],[166,10,-24]].map(
        ([x,y,angle],i) => (
          <g key={x} transform={`translate(${x} ${y}) rotate(${angle})`}>
            <rect width="7" height="6" x="-3.5" y="-1" rx="1" fill="#175542"/>
            <g className="bulb" style={{color:['#eb2738','#ffaf10','#099475','#ffaf10'][i%4],animationDelay:-i*0.54+'s'}}>
              <ellipse cy="10" rx="5" ry="7" fill="currentColor" />
              <ellipse cy="9" cx="-1.8" rx="1.1" ry="2.4" fill="white" opacity=".85"/>
            </g>
          </g>
        )
      )}
    </svg>
  )
}
