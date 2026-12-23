import React from 'react'
import './snowballGame.css'

// Particle endpoints in the snowman's 100 × 100 coordinate system.
const flakes = [
  [-23, -12, 3], [-9, -23, 2], [8, -21, 3.4], [23, -15, 2.6],
  [36, -5, 2], [28, 8, 4], [15, 18, 2.4], [6, 27, 3],
  [-13, 15, 2.5], [-28, 4, 2],
]

function Snowman({ right }) {
  return (
    <svg className={right ? 'snowPlayer rival' : 'snowPlayer'} viewBox="0 0 100 100">
      <ellipse cx="45" cy="94" rx="38" ry="5" fill="#558d7938" />
      <g className="snowPose" strokeLinecap="round" strokeLinejoin="round">
        <path d="M25 72 7 60m5 3-1-8m1 8-8 1" stroke="#764332" strokeWidth="3.8" />
        <ellipse cx="44" cy="73" rx="29" ry="23" fill="#fffef5" stroke="#63998e" strokeWidth="1.6" />
        <path d="M17 70Q27 99 71 78C63 101 12 100 17 70" fill="#c4e4e6" />
        <path d="M52 71h.2m0 10h.2" stroke="#27463c" strokeWidth="5" />
        <path d="M36 57Q30 74 14 78" fill="none" stroke="var(--wool)" strokeWidth="10" />
        <path d="m24 71 5 8m-10-5 4 8" stroke="#ffd479" strokeWidth="2.5" />
        <circle cx="44" cy="39" r="23" fill="#fffef9" stroke="#63998e" strokeWidth="1.5" />
        <path d="M23 31Q18 56 47 59Q29 54 29 30" fill="#d6edef" />
        <path d="M25 54Q42 62 62 55L65 63Q45 71 21 62Z" fill="var(--wool)" stroke="var(--trim)" strokeWidth="1.4" />
        <path d="m31 58-2 5m7-4-2 5m23-6 2 5" stroke="#ffda82" strokeWidth="2.5" />
        <g transform="rotate(-9 40 27)">
          <path d="M20 27Q24 4 43 7T65 28" fill="var(--wool)" stroke="var(--trim)" strokeWidth="1.4" />
          <circle cx="39" cy="7" r="6.5" fill="#fff6d4" stroke="#caa962" />
          <path d="M29 24q1-8 5-11m7 10V14m11 9-4-10" fill="none" stroke="var(--trim)" strokeWidth="2.5" />
          <rect x="17" y="22" width="51" height="10" rx="5" fill="var(--wool)" stroke="var(--trim)" strokeWidth="1.6"/>
          <path d="M23 27h39" stroke="#ffe09d" strokeDasharray="3 5" strokeWidth="3"/>
        </g>
        <path className="volleyEyes" d="M41 38v1m17-3v1" stroke="#243d36" strokeWidth="4.8" />
        <path d="m50 40 17 2-17 4Z" fill="#f58c26" stroke="#db6b18" strokeWidth="1.5" />
        <ellipse cx="35" cy="45" rx="5" ry="3" fill="#ffb1a0"/>
        <path d="M43 48q6 6 12 0" stroke="#47302a" strokeWidth="2" fill="none" />
        <g className="snowArm">
          <path d="M64 67 78 55 84 37" stroke="#754632" strokeWidth="4.2" fill="none"/>
          <path d="M79 42Q70 31 74 28Q77 26 79 30Q80 18 89 21Q98 24 88 44Z" fill="var(--wool)" stroke="var(--trim)" strokeWidth="1.6"/>
          <path d="m78 40 10 4" stroke="#ffda82" strokeWidth="5"/>
          <circle className="heldSnow" cx="85" cy="18" r="9" fill="white" stroke="#8dbabc" />
        </g>
      </g>
      <g transform="translate(65 28)" fill="#fff" stroke="#8ebfc5" strokeWidth=".8">
        <circle className="powderPuff" r="13" />
        {flakes.map(([x,y,r]) => (
          <circle key={x} className="snowChip" r={r}
            style={{ '--dx': x + 'px', '--dy': y + 'px' }} />
        ))}
      </g>
    </svg>
  )
}

export function SnowballGame() {
  return (
    <div className="snowVolley" aria-hidden="true">
      <Snowman />
      <Snowman right />
      <div className="snowCourt"><div className="snowFlight"><i /></div></div>
      <div className="snowCourt rival"><div className="snowFlight"><i /></div></div>
    </div>
  )
}
