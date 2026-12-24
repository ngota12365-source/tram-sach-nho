import React from 'react'

const gold = 'url(#deskBrass)', paper = '#ffefc4', dark = '#30221b', green = '#174c41'
const repeat = (n, angle, part) => Array.from({length:n}, (_,i) =>
  <g key={i} transform={'rotate(' + i*angle + ' 50 50)'}>{part}</g>)

export function DeskPaint() {
  return <svg width="0" height="0" style={{position:'absolute'}} aria-hidden="true">
    <defs>
      <linearGradient id="deskBrass" x2="95%" y2="35%">
        {['#935228','#ffcf68','#fff1ad','#ca8235','#ffda83','#905426'].map((c,i)=>
          <stop key={i} offset={i/5} stopColor={c}/>)}
      </linearGradient>
      <radialGradient id="deskGlass" cx="35%" cy="23%" r="75%">
        <stop stopColor="#fffbd1"/><stop offset=".42" stopColor="#82babb"/>
        <stop offset="1" stopColor="#1a4750"/>
      </radialGradient>
    </defs>
  </svg>
}

const art = [
  <g>
    <circle cx="50" cy="11" r="8" fill="none" stroke="#efb653" strokeWidth="5"/>
    <circle cx="50" cy="53" r="39"/><circle cx="50" cy="53" r="33" fill={paper}/>
    <g transform="translate(0 3)">
      {repeat(24,15,<path d="M50 19v4" strokeWidth="1.4"/>)}
      {repeat(4,90,<path d="M50 23 57 50H43Z" fill={green}/>)}
      {repeat(4,90,<path d="M35 35 50 44 44 50Z" fill="#ac7331"/>)}
      <path d="M50 22 56 51 44 51Z" fill="#c84825"/><circle cx="50" cy="50" r="4"/>
    </g>
  </g>,
  <g>
    <rect x="35" y="60" width="13" height="42" rx="6" transform="rotate(-42 42 42)" fill="#824228"/>
    <circle cx="40" cy="39" r="33"/><circle cx="40" cy="39" r="27" fill="url(#deskGlass)"/>
    <path d="M21 39Q22 21 40 19" fill="none" stroke="#fffee7" strokeWidth="5"/>
    <path d="M58 69 71 57 78 65 65 77Z"/>
  </g>,
  <g>
    <path d="M49 48 24 90H32L50 57 53 93H58L56 58 81 86H88L56 45Z"/>
    <g transform="rotate(-21 50 40)">
      <path d="M4 34H38V46H4Z"/><path d="M21 31H67V49H21Z"/>
      <rect x="41" y="26" width="49" height="28" rx="5"/>
      <path d="M9 31V49M45 27V53M81 26V54" strokeWidth="5"/>
      <ellipse cx="90" cy="40" rx="6" ry="15" fill={dark}/>
    </g><circle cx="50" cy="49" r="7"/>
  </g>,
  <g>
    <path d="M19 24V16H33V24M54 24V13H74V24"/>
    <rect x="5" y="23" width="90" height="57" rx="7" fill={dark}/>
    <path d="M6 39V28Q6 23 12 23H88Q94 23 94 29V39ZM6 74H94V80H6Z"/>
    <rect x="15" y="27" width="15" height="8" rx="2" fill={dark}/>
    <circle cx="56" cy="52" r="26"/><circle cx="56" cy="52" r="21" fill={dark}/>
    <circle cx="56" cy="52" r="15" fill="url(#deskGlass)"/><circle cx="53" cy="50" r="8" fill="#132532"/>
    <circle cx="47" cy="44" r="4" fill="white" stroke="none"/>
  </g>,
  <g>
    <rect x="18" y="10" width="63" height="82" rx="5" fill={paper}/>
    <rect x="16" y="6" width="65" height="79" rx="5" fill={green}/>
    <path d="M25 8V83M32 14H74V76H32Z" stroke="#ddb86f" strokeWidth="1.5" fill="none"/>
    <path d="M51 83V98L58 93 64 98V83" fill="#ba4630"/>
    <g transform="translate(3 -6)" fill="none" stroke="#ffda81" strokeWidth="2.3">
      {repeat(6,60,<path d="M50 50V31M44 35L50 41 56 35"/>)}
    </g>
  </g>,
  <g transform="rotate(33 50 50)">
    <rect x="42" y="5" width="16" height="68" rx="7" fill={green}/>
    <rect x="40" y="4" width="20" height="38" rx="6" fill={dark}/>
    <path d="M48 10V34M41 38H59M43 63H57" stroke="#ffd488" strokeWidth="4"/>
    <path d="M43 68H57L61 78 50 97 39 78Z"/><path d="M50 79V97"/><circle cx="50" cy="78" r="2"/>
  </g>,
  <g>
    <path d="M37 69Q37 61 27 50C-4 -4 103 -8 74 50Q63 61 63 69Z" fill="#ffce5c"/>
    <path d="M30 35Q31 21 46 18M42 68 37 41 50 50 63 41 57 68" fill="none" stroke="#fff9c8" strokeWidth="4"/>
    <path d="M37 68H63V86L55 93H45L37 86Z"/><path d="M38 76 63 73M38 83 63 80"/>
  </g>,
  <g>
    {repeat(12,30,<path d="M43 22V5H57V22"/>)}
    <circle cx="50" cy="50" r="34"/><circle cx="50" cy="50" r="25" fill="#5e361b"/>
    {repeat(6,60,<path d="M45 25H55V50H45Z"/>)}
    <circle cx="50" cy="50" r="12"/><circle cx="50" cy="50" r="6" fill="#523118"/>
  </g>,
  <g>
    <circle cx="50" cy="53" r="38" fill="#b36d29"/><circle cx="50" cy="48" r="38"/>
    <circle cx="50" cy="48" r="31" fill="#edb147" strokeDasharray="2 3"/>
    <path d="M50 21 57 38 75 40 61 52 65 71 50 61 35 71 39 52 25 40 43 38Z"/>
  </g>,
  <g>
    <rect x="17" y="7" width="66" height="86" rx="8" fill="#c39865"/>
    <rect x="23" y="14" width="54" height="20" rx="3" fill={green}/>
    <path d="M50 26H70" stroke="#c5d9ad"/>
    {Array.from({length:12},(_,i)=><rect key={i} x={24+i%3*18} y={41+Math.floor(i/3)*12} width="14" height="9" rx="2" fill={i===11?'#cc4927':paper}/>)}
  </g>,
  <g>
    <path d="M23 78Q20 63 49 40L36 42 25 51 13 42 32 17 32 5 48 15Q80 10 78 76Z" fill="#382820" stroke="#c39052"/>
    <path d="M52 20Q71 27 68 62M32 69Q35 58 53 43" fill="none" stroke="#906743" strokeWidth="4"/>
    <circle cx="37" cy="27" r="3" fill={paper}/><path d="M23 74H77V82L86 90H14L23 82Z"/>
  </g>,
  <g>
    <path d="M21 15H79V84H21Z"/><path d="M27 16H73V84H27Z" fill="#62351c"/>
    <path d="M31 15C31 43 46 40 46 50S31 57 31 85H69C69 56 54 60 54 50S69 42 69 15Z" fill="#cbe0ce"/>
    <path d="M37 29H63L50 46ZM34 83 50 68 66 83Z" fill="#efa52d" stroke="none"/>
    <path d="M50 45V69" stroke="#efa52d"/>
    <rect x="14" y="7" width="72" height="10" rx="4"/><rect x="14" y="83" width="72" height="10" rx="4"/>
  </g>,
  <g>
    <ellipse cx="46" cy="72" rx="42" ry="16" fill={paper}/>
    <ellipse cx="81" cy="47" rx="14" ry="13" fill="none" stroke="#f9d795" strokeWidth="7"/>
    <path d="M11 31Q16 79 45 76Q76 78 79 31Z" fill={paper}/>
    <ellipse cx="45" cy="31" rx="34" ry="13"/><ellipse cx="45" cy="32" rx="28" ry="9" fill="#9d411d"/>
    <path d="M18 46Q45 56 73 46" fill="none" stroke={green} strokeWidth="2"/>
    <path d="M45 61Q42 53 30 54Q31 64 45 61Q58 64 60 54Q48 53 45 61" fill={green} stroke="none"/>
    <g fill="#ca2625" stroke="#8e2612" strokeWidth="1">
      <circle cx="42" cy="61" r="3"/><circle cx="48" cy="61" r="3"/><circle cx="45" cy="66" r="3"/>
    </g>
  </g>,
  <g>
    <rect x="15" y="6" width="70" height="88" rx="3"/><rect x="22" y="13" width="56" height="74" fill={paper}/>
    <path d="M40 79 54 35M44 66Q31 68 30 49Q43 51 44 66M49 58Q53 43 70 49Q66 60 49 58" fill="#688452" stroke={green}/>
    <g transform="translate(4 -16)">{repeat(6,60,<ellipse cx="50" cy="40" rx="5" ry="9" fill="#db793b" stroke="#964518"/>)}<circle cx="50" cy="50" r="6"/></g>
  </g>,
  <g fill="#efb988">
    <path d="M35 85 7 43Q2 28 19 27Q18 14 34 17Q50 0 65 17Q79 13 81 27Q98 29 93 43L65 85Z"/>
    <path d="M19 27 45 79 34 17 50 79 50 12M81 27 55 79 65 17" stroke="#a25936" fill="none"/>
    <path d="M33 88 50 73 67 88Z" fill={paper}/>
  </g>,
  <g transform="rotate(40 50 50)">
    <path d="M44 40H56V93H44V88H29V79H36V74H28V66H44Z"/>
    <path d="M39 46H61V53H39Z"/>
    <circle cx="50" cy="24" r="20"/><circle cx="50" cy="23" r="11" fill="#60361c"/>
    <path d="M49 55V89" stroke="#fff3ac"/>
  </g>,
  <g>
    <path d="M48 7V76M48 8 70 14 48 21" fill="#cc4d31"/>
    <path d="M44 15Q31 45 9 65L44 60ZM54 26Q80 42 85 66L54 61Z" fill={paper}/>
    <path d="M5 70H95L78 86H24Z" fill="#9c4d28"/><path d="M17 76H83" stroke="#fbca67" strokeWidth="4"/>
    <path d="M14 93Q25 88 38 93T62 93T86 93" fill="none" stroke="#9bccc2"/>
  </g>,
  <g>
    <path d="M46 67H54V84L75 91H25L46 84Z"/>
    <path d="M72 9C120 55 59 106 16 62" stroke="#e5ac53" strokeWidth="5" fill="none"/>
    <circle cx="48" cy="40" r="34" fill="url(#deskGlass)"/>
    <path d="M19 23 42 9 52 17 41 30 30 30 29 43 17 35ZM31 43 51 47 37 69 34 54ZM61 21 77 26 78 41 65 38 62 57 51 42 55 30Z" stroke="#776533"/>
    <path d="M18 25 77 55M14 39 67 67M32 12 82 37M32 69 64 10" opacity=".45" strokeWidth="1"/>
  </g>,
]

export default function DeskArt({ id }) {
  return <svg viewBox="0 0 100 100" aria-hidden="true" fill={gold} stroke={dark}
    strokeLinejoin="round" strokeLinecap="round" strokeWidth="2.3">{art[id-1]}</svg>
}
