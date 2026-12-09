// Padrão de hexágonos com "nós" de circuito, igual ao do design da Btech
const hex = (x, y, r) =>
  Array.from({ length: 6 }, (_, i) => {
    const a = (Math.PI / 3) * i - Math.PI / 2
    return `${(x + r * Math.cos(a)).toFixed(1)},${(y + r * Math.sin(a)).toFixed(1)}`
  }).join(' ')

const R = 60
const L = R * Math.sqrt(3)
const celulas = [[2, 0], [3, 0], [1, 1], [2, 1], [3, 1], [2, 2], [3, 2], [1, 3], [2, 3], [3, 3]]
const posicao = ([c, l]) => [c * L + (l % 2 ? L / 2 : 0) + 20, l * R * 1.5 + R + 10]

export default function Hexagonos({ className = '' }) {
  return (
    <svg viewBox="0 0 420 420" className={className} aria-hidden="true" fill="none">
      {celulas.map((celula, i) => {
        const [x, y] = posicao(celula)
        return (
          <g key={celula.join('-')}>
            <polygon points={hex(x, y, R)} stroke="#12344d" strokeWidth="1.5" />
            <polygon
              points={hex(x, y, R)}
              pathLength="100"
              className="hex-luz"
              style={{ animationDelay: `${i * -0.9}s` }}
            />
            {i % 3 === 0 && (
              <>
                <path d={`M${x} ${y - R}V${y + 18}`} stroke="#0a5a8c" strokeWidth="1.5" />
                <circle cx={x} cy={y + 18} r="4" fill="#00a2ff" className="hex-no" style={{ animationDelay: `${i * -0.4}s` }} />
              </>
            )}
          </g>
        )
      })}
    </svg>
  )
}
