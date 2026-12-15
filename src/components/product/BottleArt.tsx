import { useId } from "react";
import type { Product } from "@/lib/products";

/* Colour helpers ---------------------------------------------------------- */
function hexToRgb(hex: string) {
  const h = hex.replace("#", "");
  const n = parseInt(h.length === 3 ? h.replace(/./g, "$&$&") : h, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
function mix(hex: string, target: string, amount: number) {
  const a = hexToRgb(hex);
  const b = hexToRgb(target);
  const c = a.map((v, i) => Math.round(v + (b[i] - v) * amount));
  return `rgb(${c[0]},${c[1]},${c[2]})`;
}
const lighten = (hex: string, a: number) => mix(hex, "#ffffff", a);
const darken = (hex: string, a: number) => mix(hex, "#000000", a);

function roundedRect(x: number, y: number, x2: number, y2: number, r: number) {
  return `M${x + r} ${y}H${x2 - r}Q${x2} ${y} ${x2} ${y + r}V${y2 - r}Q${x2} ${y2} ${x2 - r} ${y2}H${x + r}Q${x} ${y2} ${x} ${y2 - r}V${y + r}Q${x} ${y} ${x + r} ${y}Z`;
}

interface Geometry {
  path: string;
  top: number;
  bottom: number;
  left: number;
  right: number;
  oval: boolean;
}

function geometry(shape: Product["art"]["shape"]): Geometry {
  switch (shape) {
    case "tower":
      return { path: roundedRect(100, 128, 200, 400, 6), top: 128, bottom: 400, left: 100, right: 200, oval: false };
    case "flask":
      return { path: roundedRect(62, 186, 238, 400, 48), top: 186, bottom: 400, left: 62, right: 238, oval: true };
    case "round":
      return {
        path: "M150 196C210 196 252 240 252 298C252 356 214 400 150 400C86 400 48 356 48 298C48 240 90 196 150 196Z",
        top: 196,
        bottom: 400,
        left: 48,
        right: 252,
        oval: true,
      };
    case "obelisk":
      return {
        path: "M108 150H192Q198 150 199 156L232 392Q233 400 225 400H75Q67 400 68 392L101 156Q102 150 108 150Z",
        top: 150,
        bottom: 400,
        left: 68,
        right: 232,
        oval: false,
      };
    case "facet":
      return {
        path: "M94 172H206L240 206V366L206 400H94L60 366V206Z",
        top: 172,
        bottom: 400,
        left: 60,
        right: 240,
        oval: false,
      };
    case "cylinder":
      return { path: roundedRect(92, 148, 208, 400, 16), top: 148, bottom: 400, left: 92, right: 208, oval: false };
    case "square":
    default:
      return { path: roundedRect(70, 168, 230, 400, 10), top: 168, bottom: 400, left: 70, right: 230, oval: false };
  }
}

function Cap({ style, base, color, id }: { style: Product["art"]["cap"]; base: number; color: string; id: string }) {
  const fill = `url(#${id}-cap)`;
  const collar = (
    <rect x={133} y={base - 12} width={34} height={12} fill={`url(#${id}-collar)`} />
  );
  switch (style) {
    case "tall":
      return (
        <g>
          {collar}
          <rect x={128} y={base - 104} width={44} height={92} rx={2} fill={fill} />
          <rect x={128} y={base - 104} width={44} height={4} fill={lighten(color, 0.4)} opacity={0.5} />
        </g>
      );
    case "dome":
      return (
        <g>
          {collar}
          <path d={`M114 ${base - 12}C114 ${base - 70} 186 ${base - 70} 186 ${base - 12}Z`} fill={fill} />
        </g>
      );
    case "sphere":
      return (
        <g>
          {collar}
          <circle cx={150} cy={base - 42} r={30} fill={fill} />
          <circle cx={140} cy={base - 52} r={8} fill="#fff" opacity={0.25} />
        </g>
      );
    case "ornate":
      return (
        <g>
          {collar}
          <rect x={122} y={base - 24} width={56} height={12} rx={2} fill={fill} />
          <path
            d={`M126 ${base - 24}C126 ${base - 76} 174 ${base - 76} 174 ${base - 24}Z`}
            fill={fill}
          />
          {[-16, -6, 4, 14].map((dx) => (
            <line
              key={dx}
              x1={150 + dx}
              y1={base - 28}
              x2={150 + dx * 0.6}
              y2={base - 62}
              stroke={darken(color, 0.35)}
              strokeWidth={1}
              opacity={0.6}
            />
          ))}
          <circle cx={150} cy={base - 74} r={7} fill={fill} />
        </g>
      );
    case "disc":
      return (
        <g>
          {collar}
          <rect x={108} y={base - 38} width={84} height={26} rx={13} fill={fill} />
        </g>
      );
    case "block":
    default:
      return (
        <g>
          {collar}
          <rect x={112} y={base - 66} width={76} height={54} rx={2} fill={fill} />
          <rect x={112} y={base - 66} width={76} height={3} fill="#fff" opacity={0.18} />
        </g>
      );
  }
}

interface Props {
  product: Pick<Product, "name" | "brand" | "concentration" | "art">;
  className?: string;
  reflection?: boolean;
  title?: string;
}

export function BottleArt({ product, className, reflection = true, title }: Props) {
  const raw = useId();
  const id = "b" + raw.replace(/[^a-zA-Z0-9]/g, "");
  const { art } = product;
  const g = geometry(art.shape);
  const w = g.right - g.left;
  const h = g.bottom - g.top;
  const liquidTop = g.top + h * (1 - art.level);
  const neckTop = g.top - 14;

  const labelW = Math.min(118, w - 44);
  const labelH = g.oval ? 74 : 70;
  const labelCy = g.top + h * 0.56;
  const nameSize = Math.min(19, (labelW * 1.75) / Math.max(product.name.length, 4));
  const brandText = product.brand.toUpperCase();
  const brandSize = Math.min(6.5, (labelW - 12) / (brandText.length * 0.96));
  const concSize = Math.min(5.2, (labelW - 12) / (product.concentration.length * 0.92));

  return (
    <svg
      viewBox="0 0 300 440"
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <defs>
        <clipPath id={`${id}-clip`}>
          <path d={g.path} />
        </clipPath>
        <linearGradient id={`${id}-liquid`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={lighten(art.liquid, 0.25)} />
          <stop offset="0.55" stopColor={art.liquid} />
          <stop offset="1" stopColor={darken(art.liquid, 0.45)} />
        </linearGradient>
        <linearGradient id={`${id}-edge`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#000" stopOpacity="0.55" />
          <stop offset="0.18" stopColor="#000" stopOpacity="0.05" />
          <stop offset="0.62" stopColor="#000" stopOpacity="0" />
          <stop offset="0.86" stopColor="#000" stopOpacity="0.25" />
          <stop offset="1" stopColor="#000" stopOpacity="0.6" />
        </linearGradient>
        <linearGradient id={`${id}-shine`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.55" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="0.16" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${id}-cap`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={darken(art.capColor, 0.5)} />
          <stop offset="0.28" stopColor={lighten(art.capColor, 0.35)} />
          <stop offset="0.5" stopColor={art.capColor} />
          <stop offset="0.8" stopColor={darken(art.capColor, 0.3)} />
          <stop offset="1" stopColor={darken(art.capColor, 0.6)} />
        </linearGradient>
        <linearGradient id={`${id}-collar`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#3a3a3a" />
          <stop offset="0.4" stopColor="#d8d8d8" />
          <stop offset="1" stopColor="#2a2a2a" />
        </linearGradient>
        <linearGradient id={`${id}-fade`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.9" />
          <stop offset="0.35" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <mask id={`${id}-reflmask`}>
          <rect x="0" y="400" width="300" height="40" fill={`url(#${id}-fade)`} />
        </mask>
        <filter id={`${id}-blur`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
      </defs>

      {/* floor shadow */}
      <ellipse cx="150" cy="402" rx={w * 0.62} ry="9" fill="#000" opacity="0.55" filter={`url(#${id}-blur)`} />

      {/* reflection */}
      {reflection && (
        <g mask={`url(#${id}-reflmask)`} opacity="0.35">
          <g transform="translate(0 800) scale(1 -1)">
            <path d={g.path} fill={art.liquid} />
          </g>
        </g>
      )}

      {/* neck */}
      <rect x={136} y={neckTop} width={28} height={16} fill={darken(art.glass, 0.2)} opacity={0.9} />

      {/* body */}
      <g clipPath={`url(#${id}-clip)`}>
        <path d={g.path} fill={art.glass} opacity={0.7} />
        <rect x={g.left} y={liquidTop} width={w} height={g.bottom - liquidTop} fill={`url(#${id}-liquid)`} />
        <rect x={g.left} y={liquidTop - 1} width={w} height={2} fill="#fff" opacity={0.28} />
        {/* thick glass base */}
        {!g.oval && <rect x={g.left} y={g.bottom - 16} width={w} height={16} fill={lighten(art.glass, 0.3)} opacity={0.22} />}
        <rect x={g.left} y={g.top} width={w} height={h} fill={`url(#${id}-edge)`} />
        {g.oval ? (
          <>
            <ellipse cx={g.left + w * 0.2} cy={g.top + h * 0.4} rx={w * 0.05} ry={h * 0.26} fill={`url(#${id}-shine)`} transform={`rotate(14 ${g.left + w * 0.2} ${g.top + h * 0.4})`} />
            <path d={`M${g.right - w * 0.14} ${g.top + h * 0.3}Q${g.right - w * 0.04} ${g.top + h * 0.5} ${g.right - w * 0.14} ${g.top + h * 0.72}`} stroke="#fff" strokeOpacity={0.22} strokeWidth={2.5} fill="none" strokeLinecap="round" />
          </>
        ) : (
          <>
            <rect x={g.left + w * 0.1} y={g.top + 6} width={Math.max(10, w * 0.08)} height={h - 24} fill={`url(#${id}-shine)`} />
            <rect x={g.right - w * 0.12} y={g.top + 10} width={3} height={h - 40} fill="#fff" opacity={0.18} />
          </>
        )}
        {/* label */}
        {g.oval ? (
          <ellipse cx={150} cy={labelCy} rx={labelW / 2} ry={labelH / 2} fill={art.label} />
        ) : (
          <rect x={150 - labelW / 2} y={labelCy - labelH / 2} width={labelW} height={labelH} fill={art.label} />
        )}
        {g.oval ? (
          <ellipse cx={150} cy={labelCy} rx={labelW / 2 - 5} ry={labelH / 2 - 5} fill="none" stroke={art.labelInk} strokeWidth={0.6} opacity={0.6} />
        ) : (
          <rect x={150 - labelW / 2 + 5} y={labelCy - labelH / 2 + 5} width={labelW - 10} height={labelH - 10} fill="none" stroke={art.labelInk} strokeWidth={0.6} opacity={0.6} />
        )}
        <text
          x={150}
          y={labelCy - 14}
          textAnchor="middle"
          fill={art.labelInk}
          style={{ fontFamily: "var(--font-sans)", fontSize: brandSize, letterSpacing: brandSize * 0.34 }}
        >
          {brandText}
        </text>
        <text
          x={150}
          y={labelCy + 6}
          textAnchor="middle"
          fill={art.labelInk}
          style={{ fontFamily: "var(--font-display)", fontSize: nameSize, fontStyle: "italic" }}
        >
          {product.name}
        </text>
        <text
          x={150}
          y={labelCy + 21}
          textAnchor="middle"
          fill={art.labelInk}
          opacity={0.75}
          style={{ fontFamily: "var(--font-sans)", fontSize: concSize, letterSpacing: concSize * 0.38 }}
        >
          {product.concentration.toUpperCase()}
        </text>
      </g>
      <path d={g.path} fill="none" stroke="#fff" strokeOpacity={0.22} strokeWidth={1} />

      <Cap style={art.cap} base={neckTop + 2} color={art.capColor} id={id} />
    </svg>
  );
}
