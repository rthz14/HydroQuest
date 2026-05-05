import { motion } from 'framer-motion'

interface Props {
  percentage: number
  size?: number
}

export default function WaterBottle({ percentage, size = 200 }: Props) {
  const clampedPct = Math.min(100, Math.max(0, percentage))
  const fillHeight = (clampedPct / 100) * 70 // 70% of the bottle body is fillable

  const waveColor = clampedPct >= 100
    ? 'rgba(34, 211, 238, 0.85)'
    : 'rgba(6, 170, 234, 0.75)'

  return (
    <div style={{ width: size, height: size * 1.5 }} className="relative flex flex-col items-center">
      <svg
        viewBox="0 0 100 150"
        width={size}
        height={size * 1.5}
        className="absolute top-0 left-0"
      >
        <defs>
          <clipPath id="bottle-clip">
            <path d="M35,15 L25,30 Q20,35 20,45 L20,125 Q20,135 30,135 L70,135 Q80,135 80,125 L80,45 Q80,35 75,30 L65,15 Z" />
          </clipPath>
          <linearGradient id="bottle-glass" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.15)" />
            <stop offset="40%" stopColor="rgba(255,255,255,0.05)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0.1)" />
          </linearGradient>
        </defs>

        {/* Bottle body outline */}
        <path
          d="M35,15 L25,30 Q20,35 20,45 L20,125 Q20,135 30,135 L70,135 Q80,135 80,125 L80,45 Q80,35 75,30 L65,15 Z"
          fill="rgba(255,255,255,0.04)"
          stroke="rgba(6,170,234,0.5)"
          strokeWidth="1.5"
        />

        {/* Cap */}
        <rect x="38" y="8" width="24" height="10" rx="4"
          fill="rgba(6,170,234,0.6)"
          stroke="rgba(6,170,234,0.9)"
          strokeWidth="1"
        />

        {/* Water fill */}
        <g clipPath="url(#bottle-clip)">
          <motion.rect
            x="0"
            y={135 - (fillHeight / 100) * 100}
            width="100"
            height={(fillHeight / 100) * 100 + 10}
            fill={waveColor}
            initial={false}
            animate={{ y: 135 - (fillHeight / 100) * 100 }}
            transition={{ type: 'spring', stiffness: 60, damping: 15 }}
          />
          {/* Wave on top of water */}
          <motion.path
            d={`M-10,${135 - (fillHeight / 100) * 100} Q10,${135 - (fillHeight / 100) * 100 - 5} 30,${135 - (fillHeight / 100) * 100} Q50,${135 - (fillHeight / 100) * 100 + 5} 70,${135 - (fillHeight / 100) * 100} Q90,${135 - (fillHeight / 100) * 100 - 5} 110,${135 - (fillHeight / 100) * 100} L110,145 L-10,145 Z`}
            fill={waveColor}
            animate={{
              d: [
                `M-10,${135 - (fillHeight / 100) * 100} Q10,${135 - (fillHeight / 100) * 100 - 5} 30,${135 - (fillHeight / 100) * 100} Q50,${135 - (fillHeight / 100) * 100 + 5} 70,${135 - (fillHeight / 100) * 100} Q90,${135 - (fillHeight / 100) * 100 - 5} 110,${135 - (fillHeight / 100) * 100} L110,145 L-10,145 Z`,
                `M-10,${135 - (fillHeight / 100) * 100 + 3} Q10,${135 - (fillHeight / 100) * 100 - 2} 30,${135 - (fillHeight / 100) * 100 + 3} Q50,${135 - (fillHeight / 100) * 100 - 2} 70,${135 - (fillHeight / 100) * 100 + 3} Q90,${135 - (fillHeight / 100) * 100 - 2} 110,${135 - (fillHeight / 100) * 100 + 3} L110,145 L-10,145 Z`,
              ]
            }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          />

          {/* Bubbles */}
          {clampedPct > 0 && [0.3, 0.6, 0.45].map((x, i) => (
            <motion.circle
              key={i}
              cx={100 * x}
              cy={135}
              r={i === 0 ? 2 : 1.5}
              fill="rgba(255,255,255,0.4)"
              animate={{
                cy: [135, 135 - (fillHeight / 100) * 80],
                opacity: [0.6, 0],
              }}
              transition={{
                duration: 2 + i * 0.5,
                repeat: Infinity,
                delay: i * 0.8,
                ease: 'easeOut',
              }}
            />
          ))}
        </g>

        {/* Bottle glass reflection */}
        <path
          d="M35,15 L25,30 Q20,35 20,45 L20,125 Q20,135 30,135 L70,135 Q80,135 80,125 L80,45 Q80,35 75,30 L65,15 Z"
          fill="url(#bottle-glass)"
          stroke="none"
        />

        {/* Measurement lines */}
        {[25, 50, 75].map(pct => {
          const y = 135 - (pct / 100) * 100
          return (
            <g key={pct}>
              <line x1="20" y1={y} x2="28" y2={y} stroke="rgba(255,255,255,0.25)" strokeWidth="0.8" />
              <line x1="72" y1={y} x2="80" y2={y} stroke="rgba(255,255,255,0.25)" strokeWidth="0.8" />
            </g>
          )
        })}

        {/* Percentage text */}
        <text x="50" y="80" textAnchor="middle" fontSize="14" fontWeight="bold"
          fill={clampedPct > 40 ? 'white' : 'rgba(6,170,234,0.9)'}
          style={{ fontFamily: 'system-ui', textShadow: '0 1px 3px rgba(0,0,0,0.5)' }}
        >
          {Math.round(clampedPct)}%
        </text>
      </svg>
    </div>
  )
}
