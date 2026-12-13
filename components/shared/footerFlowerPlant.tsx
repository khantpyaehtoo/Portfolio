import { cn } from "@/lib/utils";

interface FooterFlowerPlantProps {
    className?: string;
}

interface LeafConfig {
    /** Attachment point on the main stem. */
    x: number;
    y: number;
    /** Offset from the stem to the base of the leaf cluster. */
    dx: number;
    dy: number;
    /** Direction of the central leaflet, in degrees. */
    angle: number;
    scale: number;
    /** Short stalk connecting the stem to the leaf cluster. */
    petiole: string;
}

const LEAVES: LeafConfig[] = [
    {
        x: 97,
        y: 289,
        dx: -16,
        dy: -8,
        angle: -45,
        scale: 1,
        petiole: "M 0 0 C -5 -1, -11 -4, -16 -8",
    },
    {
        x: 106,
        y: 240,
        dx: 22,
        dy: -8,
        angle: 72,
        scale: 0.82,
        petiole: "M 0 0 C 7 -1, 15 -4, 22 -8",
    },
    {
        x: 132,
        y: 186,
        dx: -16,
        dy: -6,
        angle: -48,
        scale: 0.66,
        petiole: "M 0 0 C -5 0, -11 -2, -16 -6",
    },
    {
        x: 109,
        y: 342,
        dx: 14,
        dy: -6,
        angle: 52,
        scale: 0.55,
        petiole: "M 0 0 C 5 0, 10 -2, 14 -6",
    },
];

function Leaf({ x, y, dx, dy, angle, scale, petiole }: LeafConfig) {
    return (
        <g transform={`translate(${x} ${y})`}>
            <path
                d={petiole}
                fill="none"
                stroke="var(--np-stem)"
                strokeWidth="3"
                strokeLinecap="round"
            />
            <g transform={`translate(${dx} ${dy}) rotate(${angle}) scale(${scale})`}>
                <ellipse
                    cx="0"
                    cy="-25"
                    rx="16"
                    ry="24"
                    fill="url(#footer-plant-leaf)"
                />
                <ellipse
                    cx="-23"
                    cy="-3"
                    rx="15"
                    ry="20"
                    transform="rotate(-38 -23 -3)"
                    fill="url(#footer-plant-leaf)"
                />
                <ellipse
                    cx="23"
                    cy="-3"
                    rx="15"
                    ry="20"
                    transform="rotate(38 23 -3)"
                    fill="url(#footer-plant-leaf)"
                />
                <path
                    d="M 0 4 L 0 -28 M 0 -4 L -14 -12 M 0 -4 L 14 -12"
                    stroke="var(--np-leaf-dark)"
                    strokeOpacity="0.32"
                    strokeWidth="1.3"
                    strokeLinecap="round"
                    fill="none"
                />
            </g>
        </g>
    );
}

/**
 * Large single Nemophila (baby blue eyes) plant for the footer backdrop.
 * Includes the full structure: curved stem, lobed leaves, sepals and one
 * large five-petal bloom.
 */
export default function FooterFlowerPlant({
    className,
}: FooterFlowerPlantProps) {
    const petals = [0, 72, 144, 216, 288];
    const stamens = [18, 90, 162, 234, 306];

    return (
        <svg
            viewBox="40 0 170 380"
            className={cn("footer-flower-plant", className)}
            aria-hidden="true"
            focusable="false"
        >
            <defs>
                <radialGradient
                    id="footer-plant-petal"
                    gradientUnits="userSpaceOnUse"
                    cx="0"
                    cy="0"
                    r="66"
                >
                    <stop
                        offset="0%"
                        style={{ stopColor: "var(--np-petal-light)" }}
                    />
                    <stop
                        offset="52%"
                        style={{ stopColor: "var(--np-petal-mid)" }}
                    />
                    <stop
                        offset="100%"
                        style={{ stopColor: "var(--np-petal-edge)" }}
                    />
                </radialGradient>
                <linearGradient
                    id="footer-plant-leaf"
                    x1="0"
                    y1="0"
                    x2="0.35"
                    y2="1"
                >
                    <stop
                        offset="0%"
                        style={{ stopColor: "var(--np-leaf-light)" }}
                    />
                    <stop
                        offset="58%"
                        style={{ stopColor: "var(--np-leaf)" }}
                    />
                    <stop
                        offset="100%"
                        style={{ stopColor: "var(--np-leaf-dark)" }}
                    />
                </linearGradient>
            </defs>

            {/* Stem */}
            <path
                d="M 108 380 C 120 334, 86 302, 99 258 C 112 214, 142 206, 130 168 C 124 150, 126 140, 126 126"
                fill="none"
                stroke="var(--np-stem)"
                strokeWidth="5.5"
                strokeLinecap="round"
            />

            {/* Leaves */}
            {LEAVES.map((leaf) => (
                <Leaf key={`${leaf.x}-${leaf.y}`} {...leaf} />
            ))}

            {/* Bloom */}
            <g transform="translate(126 86)">
                <g className="footer-bloom-sway">
                    {/* Sepals */}
                    <path
                        d="M 0 6 C -7 20, -7 32, 0 40 C 7 32, 7 20, 0 6 Z"
                        fill="var(--np-leaf-dark)"
                    />
                    <path
                        d="M -5 6 C -19 13, -24 24, -19 33 C -10 28, -6 17, -3 8 Z"
                        fill="var(--np-leaf)"
                    />
                    <path
                        d="M 5 6 C 19 13, 24 24, 19 33 C 10 28, 6 17, 3 8 Z"
                        fill="var(--np-leaf)"
                    />

                    {/* Petals */}
                    {petals.map((angle) => (
                        <g key={angle} transform={`rotate(${angle})`}>
                            <path
                                d="M 0 0 C -18 -8, -30 -30, -26 -50 C -23 -66, -10 -73, -4 -66 C -2 -63, 2 -63, 4 -66 C 10 -73, 23 -66, 26 -50 C 30 -30, 18 -8, 0 0 Z"
                                fill="url(#footer-plant-petal)"
                                stroke="var(--np-petal-edge)"
                                strokeOpacity="0.22"
                                strokeWidth="0.9"
                            />
                            <path
                                d="M 0 -14 L 0 -56"
                                stroke="var(--np-petal-vein)"
                                strokeOpacity="0.2"
                                strokeWidth="1.1"
                                strokeLinecap="round"
                            />
                        </g>
                    ))}

                    {/* Center */}
                    <circle r="14" fill="var(--np-center)" />
                    <circle
                        r="14"
                        fill="none"
                        stroke="var(--np-petal-edge)"
                        strokeOpacity="0.28"
                        strokeWidth="1"
                    />
                    {stamens.map((angle) => {
                        const rad = (angle * Math.PI) / 180;
                        return (
                            <circle
                                key={angle}
                                cx={Math.cos(rad) * 8}
                                cy={Math.sin(rad) * 8}
                                r="1.9"
                                fill="var(--np-dot)"
                            />
                        );
                    })}
                </g>
            </g>
        </svg>
    );
}
