import { Scene } from "./interactive"

const points = Array.from({ length: 53 }, (_, i) => i - 26)

function Agent() {
  return <g>
    {[-1, 1].map(s => <g key={s} transform={`translate(320 150) scale(${s} 1)`}>
      {[-1, 1].map(d => <g key={d} transform={`scale(1 ${d})`}>
        <path d="M62 5h64l70 39h75M18 52l85 48h83M80 32l74 42h74" strokeOpacity=".48" />
        <path className="signal" d="M62 5h64l70 39h75M18 52l85 48h83M80 32l74 42h74" strokeDasharray="16 288" strokeWidth="4" />
        <circle cx="271" cy="44" r="4" fill="currentColor"/><circle cx="186" cy="100" r="5"/>
        <circle cx="228" cy="74" r="3" fill="currentColor"/>
      </g>)}
    </g>)}
    {[46, 19, -8, -35].map((y, i) => <g key={y} transform={`translate(320 ${150+y})`}>
      <path d="M-102 0v13L0 68l102-55V0" fill="#0b2624" />
      <path d="M-102 0L0-55 102 0 0 55Z" fill={i===3 ? "url(#agent)" : "#12493c"}/>
      <path d="M0 55v13"/>
    </g>)}
    <g transform="translate(320 115) scale(1 .55)" stroke="#09392b" strokeWidth="5">
      <path d="M-36 0h72M0-35v70M-23-23l46 46M-23 23l46-46"/>
      <circle r="19" fill="#164f3b"/>
    </g>
  </g>
}

function Voice() {
  return <g>
    {points.map(i => {
      const h = 4 + Math.sin(i * .7) ** 2 * (100 - 3.8 * Math.abs(i)) * (.8 + .2 * Math.cos(i * .8))
      return <path key={i} className="bar" style={{animationDelay: `${i * -.11 - 3}s`}} d={`M${320+i*11} ${150-h}v${2*h}`} strokeLinecap="round" strokeWidth="5" opacity={1 - Math.abs(i)/30}/>
    })}
    <circle cx="320" cy="150" r="111" opacity=".45" strokeDasharray="2 7" />
    <circle cx="320" cy="150" r="91" fill="#241909" strokeWidth="2" />
    <circle cx="320" cy="150" r="78" fill="url(#voice)" />
    <g stroke="#502913" strokeWidth="7" strokeLinecap="round">
      <rect x="302" y="105" width="36" height="63" rx="18" />
      <path d="M287 144v6a33 33 0 0 0 66 0v-6m-33 40v14m-21 0h42" />
    </g>
  </g>
}

function Travel() {
  return <g>
    <g transform="rotate(19 320 154)">
      <circle cx="320" cy="154" r="119" fill="url(#travel)" fillOpacity=".18" />
      {[38,77,103].map(x => <ellipse key={x} cx="320" cy="154" rx={x} ry="119" opacity=".68"/>)}
      {[-98,-69,-36,0,36,69,98].map(y => {
        const x=Math.sqrt(119**2-y**2)
        return <path key={y} d={`M${320-x} ${154+y}q${x} 27 ${2*x} 0`} opacity=".6" />
      })}
    </g>
    <path className="route" d="M122 240Q93 158 307 160T487 86" strokeDasharray="7 8" strokeWidth="3" />
    <circle cx="122" cy="240" r="6" fill="currentColor"/>
    <g className="plane">
      <path d="M401 70l124-33-52 111-18-47Z" fill="url(#travel)" />
      <path d="M455 101l70-64-79 83z" fill="#10204b" stroke="#10204b"/>
    </g>
  </g>
}

function Truth() {
  return <g>
    {points.slice(17,36).map(i => <path key={i} d={`M75 ${150+i*12}h490`} strokeDasharray={`${15+(i+10)*4} 12 14 18`} opacity={.45-Math.abs(i)/24} strokeWidth="3"/>)}
    <path d="M320 28q45 32 107 40v66q0 78-107 138-107-60-107-138V68q62-8 107-40Z" fill="#211734" strokeWidth="2"/>
    <path d="M320 49q34 25 88 34v51q0 63-88 116-88-53-88-116V83q54-9 88-34Z" fill="url(#truth)" />
    <path className="verify" d="M277 142l29 29 56-59" pathLength="1" stroke="#2e1856" strokeWidth="15" strokeLinecap="round" strokeLinejoin="round"/>
  </g>
}

const art = { agent: Agent, voice: Voice, travel: Travel, truth: Truth }

export function ProjectArt({ id }: { id: keyof typeof art }) {
  const Drawing = art[id]
  return <Scene name={`art ${id}`}>
    <svg aria-hidden="true" viewBox="0 0 640 300" fill="none" stroke="currentColor" strokeWidth="1.6">
      <defs><linearGradient id={id} x2=".7" y2="1">
        <stop stopColor="white"/><stop offset=".48" stopColor="currentColor"/><stop offset="1" stopColor="currentColor" stopOpacity=".4"/>
      </linearGradient></defs>
      <Drawing />
    </svg>
  </Scene>
}

