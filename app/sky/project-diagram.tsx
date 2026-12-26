// A small constellation in the index follows the same route as the expanded diagram.
const marks = {
  strawhats: [[4, 22], [17, 11], [34, 6], [42, 23], [31, 34], [17, 11]],
  adia: [[3, 29], [16, 17], [23, 5], [38, 14], [42, 31], [16, 17]],
  kairos: [[4, 15], [8, 32], [22, 21], [37, 8], [43, 25], [22, 21], [4, 15]],
  cerebro: [[4, 32], [7, 11], [23, 24], [35, 6], [42, 26], [23, 24]],
} as const

export type ProjectId = keyof typeof marks

export function ProjectMark({ id }: { id: ProjectId }) {
  const stars = marks[id]
  return (
    <svg viewBox="0 0 46 40" fill="none" aria-hidden="true">
      <polyline points={stars.join(" ")} stroke="currentColor" strokeWidth="1" />
      {stars.slice(0, 5).map(([x, y], i) =>
        <circle key={x} cx={x} cy={y} r={i === 2 ? 3.5 : 2} fill="currentColor" stroke="none" />
      )}
      <circle cx={stars[2][0]} cy={stars[2][1]} r="6.5" stroke="currentColor" strokeWidth=".8" opacity=".65" />
    </svg>
  )
}

function Star({ x, y, active = false }: { x: number, y: number, active?: boolean }) {
  return (
    <g transform={`translate(${x} ${y})`} className={active ? "lit" : ""}>
      <circle className="node" r="9" />
      <circle r="3" fill="currentColor" />
      {active && <>
        <circle className="pulse" r="14" opacity=".5" />
        <path d="M0-20v8m0 24v8M-20 0h8m24 0h8" />
      </>}
    </g>
  )
}

function Iris({ step, retried }: DiagramState) {
  const failed = step === 2 && !retried
  return <>
    <path className="guide" d="M88 78H120M244 78H274M182 14V58M182 94V140" />
    <path className="lit trace" key={step} pathLength="1"
      d={step === 0 ? "M60 78Q116 15 182 37T300 78" : "M60 78Q116 15 182 37T300 78Q240 137 182 117T60 78"} />
    {step === 0 && <path className="guide" d="M60 78Q117 143 182 117T300 78" />}
    <Star x={60} y={78} active={step === 0} />
    <Star x={182} y={37} active={step === 1} />
    {step > 0 && <Star x={182} y={117} />}
    <Star x={300} y={78} active={step === 2} />
    <text x="60" y="118">Iris</text>
    <text x="182" y="82" className="lit">{["setosa", "2 pods", failed ? "Unchanged" : "2 in snapshot"][step]}</text>
    <text x="300" y="118">{step ? "2/2" : "1/1"} ready</text>
    <text x="60" y="43">Gen {failed ? 2 : step + 1}</text>
  </>
}

function Review({ step }: { step: number }) {
  const samples = ["Create web group", "High severity", "Port 22 · All IPs"]
  return <>
    <path className="guide" d="M14 86H112M248 86H346M60 66V116M300 66V116M12 109L180 32L348 109" />
    <path d="M60 86 180 32 300 86" />
    <path key={step} className="lit trace" pathLength="1" d={["M25 102 60 86", "M60 86 180 32", "M180 32 300 86"][step]} />
    <Star x={60} y={86} active={step === 0} />
    <Star x={180} y={32} active={step === 1} />
    <Star x={300} y={86} active={step === 2} />
    <text x="60" y="52">Terraform</text>
    <text x="180" y="71">Port 22</text>
    <text x="300" y="52">File</text>
    <text x="180" y="137" className="lit">{samples[step]}</text>
  </>
}

const routes = [
  "M56 76C106 -2 256 -2 307 76",
  "M56 76C106 154 256 154 307 76",
]

function Graph({ step, sequence }: DiagramState) {
  const fixed = step === 2
  return <>
    <ellipse className="guide" cx="181" cy="76" rx="153" ry="72" />
    {routes.map((path, index) => {
      const connected = !fixed || index === 0
      return (
        <g key={path} className={connected ? "lit" : "guide"}>
          <path d={path} strokeWidth={connected ? 1.6 : 1} />
          {step > 0 && connected && (
            <circle key={`${step}-${sequence}`} className="packet" r="4.2" fill="currentColor"
              style={{ offsetPath: `path('${path}')` }} />
          )}
        </g>
      )
    })}
    {[56, 307].map(x => (
      <g key={x}>
        <g transform={`translate(${x} 76) rotate(-40)`}>
          <ellipse rx="44" ry="23" opacity=".45" />
          {Array.from({ length: 21 }, (_, i) => (
            <circle key={i} cx={Math.cos(i * 2.4) * (15 + i * 1.5)} cy={Math.sin(i * 2.4) * (10 + i * .9)}
              r={i % 3 ? 1 : 2} fill="currentColor" stroke="none" opacity={i % 3 ? .6 : 1} />
          ))}
        </g>
        <Star x={x} y={76} active={step === 0 ? x === 56 : x === 307} />
      </g>
    ))}
    <text x="56" y="138">Server</text>
    <text x="307" y="138">Browser</text>
    <text className="lit" x="182" y="48">Socket A</text>
    <text x="182" y="80">{["Ready", "1 sent → 2", "1 sent → 1"][step]}</text>
    <text className={fixed ? "" : "lit"} x="182" y="112">{fixed ? "B closed" : "Socket B"}</text>
  </>
}

function Quota({ step, worker, blocked }: DiagramState) {
  const fromB = worker === "B"
  const path = fromB ? "M300 78Q248 78 226 116" : "M60 78Q112 78 133 40"
  return <>
    <ellipse className="guide" cx="180" cy="78" rx="154" ry="62" />
    <path d="M60 78Q112 78 133 40L180 78 226 116Q248 78 300 78" />
    {worker && <path className="lit trace" key={`${worker}-${step}-${blocked}`} pathLength="1"
      d={blocked ? path : path + "L180 78"} />}
    <Star x={60} y={78} active={worker === "A"} />
    <Star x={300} y={78} active={fromB} />
    <Star x={133} y={40} />
    <Star x={226} y={116} />
    {blocked && <g transform={fromB ? "translate(226 116)" : "translate(133 40)"} className="lit">
      <circle r="12" className="node" />
      <path d="M-4 -4 4 4M-4 4 4 -4" strokeWidth="2" />
    </g>}
    <circle className="node" cx="180" cy="78" r="28" />
    <circle className="lit" cx="180" cy="78" r="28" strokeWidth="3" pathLength="2"
      strokeDasharray="2" strokeDashoffset={2 - step} transform="rotate(-90 180 78)" />
    <text className="lit" x="180" y="83">{step}/2</text>
    <text x="60" y="46">A</text>
    <text x="300" y="46">B</text>
    <text x="180" y="143">PostgreSQL</text>
  </>
}

const diagrams = { strawhats: Iris, adia: Review, kairos: Graph, cerebro: Quota }

type DiagramState = { step: number, retried?: boolean, worker?: string, blocked?: boolean, sequence?: number }

export function ProjectDiagram({ id, ...state }: { id: ProjectId } & DiagramState) {
  const Diagram = diagrams[id]
  return (
    <div className="diagram-stage">
      <div className="diagram-origin" aria-hidden="true"><ProjectMark id={id} /></div>
      <svg className="project-diagram" viewBox="0 0 360 158" fill="none" stroke="currentColor"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <Diagram {...state} />
      </svg>
    </div>
  )
}
