import { motion } from 'framer-motion';

/**
 * TreeEdge component - renders an edge between two nodes
 * Shows flowing animation only on the current edge being traversed
 */
export default function TreeEdge({ from, to, isHighlighted, isCurrent, isNew, delay = 0 }) {
    const x1 = from.x;
    const y1 = from.y;
    const x2 = to.x;
    const y2 = to.y;

    const gradientId = `edge-gradient-${from.id}-${to.id}`;

    return (
        <g>
            {/* Gradient for current edge flowing effect */}
            {isCurrent && (
                <defs>
                    <linearGradient
                        id={gradientId}
                        gradientUnits="userSpaceOnUse"
                        x1={x1} y1={y1} x2={x2} y2={y2}
                    >
                        <motion.stop
                            offset="0%"
                            animate={{
                                stopColor: ['#ff6600', '#ffcc00', '#ffffff', '#ffcc00', '#ff6600'],
                            }}
                            transition={{
                                duration: 0.5,
                                repeat: Infinity,
                                ease: 'linear',
                            }}
                        />
                        <motion.stop
                            offset="100%"
                            animate={{
                                stopColor: ['#ffcc00', '#ffffff', '#ffcc00', '#ff6600', '#ffcc00'],
                            }}
                            transition={{
                                duration: 0.5,
                                repeat: Infinity,
                                ease: 'linear',
                            }}
                        />
                    </linearGradient>
                </defs>
            )}

            {/* Base edge line */}
            <motion.line
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke={isCurrent ? `url(#${gradientId})` : (isHighlighted ? '#ffcc00' : '#ff6600')}
                strokeWidth={isCurrent ? 5 : (isHighlighted ? 3 : 2)}
                strokeLinecap="round"
                initial={isNew ? { pathLength: 0, opacity: 0 } : { pathLength: 1, opacity: 1 }}
                animate={{
                    pathLength: 1,
                    opacity: 1,
                    strokeWidth: isCurrent ? 5 : (isHighlighted ? 3 : 2),
                }}
                transition={{
                    duration: 0.3,
                    delay,
                    strokeWidth: { duration: 0.15 },
                }}
            />

            {/* Flowing particle only on current edge */}
            {isCurrent && (
                <>
                    <defs>
                        <filter id="particle-glow" x="-100%" y="-100%" width="300%" height="300%">
                            <feGaussianBlur stdDeviation="3" result="blur" />
                            <feMerge>
                                <feMergeNode in="blur" />
                                <feMergeNode in="SourceGraphic" />
                            </feMerge>
                        </filter>
                    </defs>
                    <motion.circle
                        r={6}
                        fill="#ffffff"
                        filter="url(#particle-glow)"
                        initial={{ cx: x1, cy: y1, opacity: 0 }}
                        animate={{
                            cx: [x1, x2],
                            cy: [y1, y2],
                            opacity: [0, 1, 1, 0],
                        }}
                        transition={{
                            duration: 0.4,
                            repeat: Infinity,
                            ease: 'easeOut',
                        }}
                    />
                </>
            )}
        </g>
    );
}
