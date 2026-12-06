import { useId } from "react";

type Bloom = { x: number; y: number; scale: number; rotate: number; kind?: "open" | "half" | "bud" };
type Branch = { name: string; main: string; twigs: string[]; leaves: string[]; blooms: Bloom[] };

// Each path starts at the corner's root; coordinates on the flowers are their
// attachment points, so both branches and blossoms have useful future pivots.
const branches: Branch[] = [
  { name: "top-left", main: "M0 0 C36 21 56 51 93 65 C128 78 155 67 199 91 C221 103 239 106 267 105 C239 110 219 107 197 95 C154 73 128 82 91 69 C52 55 33 25 0 0Z", twigs: ["M89 67 Q78 85 76 109", "M132 77 Q145 59 149 39", "M196 92 Q204 78 220 69", "M210 99 Q224 118 241 128"], leaves: ["M108 73 Q100 50 79 47 Q86 64 108 73Z", "M177 86 Q181 67 197 61 Q195 77 177 86Z"], blooms: [{x:76,y:109,scale:.9,rotate:19},{x:149,y:39,scale:.67,rotate:-23},{x:220,y:69,scale:.65,rotate:30,kind:"half"},{x:241,y:128,scale:.52,rotate:52,kind:"bud"},{x:266,y:106,scale:.68,rotate:-12}] },
  { name: "top-right", main: "M0 0 C-25 29 -44 38 -72 50 C-103 64 -120 90 -153 99 C-177 106 -204 100 -233 119 C-204 104 -176 111 -151 103 C-117 94 -100 69 -69 54 C-39 41 -21 27 0 0Z", twigs: ["M-72 52 Q-78 29 -99 19", "M-118 82 Q-103 103 -106 125", "M-154 101 Q-168 81 -186 76", "M-202 109 Q-213 94 -228 92"], leaves: ["M-90 62 Q-68 65 -64 82 Q-82 79 -90 62Z", "M-174 105 Q-181 123 -199 125 Q-192 111 -174 105Z"], blooms: [{x:-99,y:19,scale:.57,rotate:38,kind:"bud"},{x:-106,y:125,scale:.83,rotate:-16},{x:-186,y:76,scale:.72,rotate:18},{x:-228,y:92,scale:.55,rotate:-34,kind:"half"},{x:-233,y:119,scale:.6,rotate:25}] },
  { name: "bottom-left", main: "M0 0 C30 -11 49 -34 76 -42 C111 -52 130 -44 157 -64 C180 -82 201 -94 236 -90 C202 -90 182 -78 160 -60 C132 -40 110 -48 78 -38 C49 -29 32 -8 0 0Z", twigs: ["M76 -40 Q73 -65 85 -81", "M119 -48 Q127 -25 143 -19", "M158 -62 Q165 -44 184 -37", "M201 -84 Q208 -105 221 -116", "M225 -90 Q241 -74 257 -73"], leaves: ["M99 -47 Q91 -29 71 -27 Q80 -43 99 -47Z", "M177 -75 Q177 -94 194 -103 Q192 -87 177 -75Z"], blooms: [{x:85,y:-81,scale:.78,rotate:-12},{x:143,y:-19,scale:.61,rotate:42,kind:"half"},{x:184,y:-37,scale:.88,rotate:-32},{x:221,y:-116,scale:.48,rotate:22,kind:"bud"},{x:257,y:-73,scale:.58,rotate:10}] },
  { name: "bottom-right", main: "M0 0 C-31 -17 -39 -42 -75 -51 C-104 -58 -125 -46 -156 -68 C-180 -85 -197 -94 -226 -91 C-196 -98 -177 -88 -153 -72 C-124 -52 -103 -63 -73 -55 C-37 -46 -27 -19 0 0Z", twigs: ["M-75 -53 Q-58 -73 -62 -94", "M-115 -57 Q-121 -36 -140 -27", "M-157 -70 Q-158 -91 -174 -105", "M-196 -91 Q-207 -76 -226 -72"], leaves: ["M-91 -56 Q-93 -76 -109 -84 Q-108 -68 -91 -56Z", "M-174 -80 Q-189 -65 -206 -68 Q-194 -78 -174 -80Z"], blooms: [{x:-62,y:-94,scale:.68,rotate:26,kind:"half"},{x:-140,y:-27,scale:.75,rotate:-20},{x:-174,y:-105,scale:.51,rotate:18,kind:"bud"},{x:-226,y:-72,scale:.87,rotate:15},{x:-226,y:-91,scale:.6,rotate:-30}] },
];

const growthPaths: Record<string, string> = {
  "top-left": "M0 0 C36 21 56 51 93 67 C128 80 155 69 198 93 C221 105 239 108 267 105",
  "top-right": "M0 0 C-25 29 -44 38 -72 52 C-103 66 -120 92 -153 101 C-177 108 -204 102 -233 119",
  "bottom-left": "M0 0 C30 -11 49 -32 77 -40 C111 -50 130 -42 158 -62 C180 -80 201 -92 236 -90",
  "bottom-right": "M0 0 C-31 -17 -39 -44 -74 -53 C-104 -60 -125 -49 -155 -70 C-180 -86 -197 -96 -226 -91",
};

function BlossomShape({ kind, wash }: { kind: "open" | "bud"; wash: string }) {
  return kind === "bud" ? <g className="botanical-bud"><path d="M0 2 C-8 -2 -10 -12 -5 -20 C0 -27 9 -22 10 -13 C11 -6 6 0 0 2Z" fill={`url(#${wash})`} stroke="#C8A8B8" strokeWidth=".8"/><path d="M0 1 Q-4 -5 -5 -13 M1 0 Q5 -7 5 -15" fill="none" stroke="#D5A6B7" strokeWidth=".7"/><path d="M0 3 Q-7 1 -9 -5 Q-4 -3 0 -2 Q5 -3 9 -7 Q8 1 0 3Z" fill="#C8A8B8"/></g> : <>
      <g className="botanical-petals" fill={`url(#${wash})`} stroke="#C8A8B8" strokeWidth=".65" strokeLinejoin="round">
        <path d="M0 2 C-8 -1 -15 -12 -13 -22 C-12 -29 -7 -32 -2 -28 Q0 -31 3 -29 C10 -27 10 -18 8 -13 Q6 -5 0 2Z" />
        <path d="M1 1 C5 -8 16 -16 25 -13 C31 -11 33 -5 29 -2 Q32 1 28 5 C23 10 12 9 1 3Z" />
        <path d="M1 2 C13 3 22 12 20 22 C19 28 13 31 9 28 Q6 32 2 28 C-3 24 -4 12 1 2Z" />
        <path d="M0 2 C-5 12 -14 24 -23 20 C-29 18 -30 13 -27 9 Q-30 6 -27 2 C-22 -4 -10 -4 0 2Z" />
        <path d="M-1 2 C-13 2 -25 -5 -25 -14 C-25 -20 -20 -24 -16 -22 Q-14 -26 -10 -23 C-4 -20 0 -9 1 0Z" />
      </g>
      <g className="botanical-petal-details" fill="none" stroke="#D5A6B7" strokeWidth=".65" opacity=".85"><path d="M0 -3 Q-4 -14 -5 -23 M2 -5 Q5 -15 4 -22 M5 0 Q15 -6 23 -6 M5 3 Q15 3 22 5 M2 6 Q8 15 9 23 M-2 6 Q-9 14 -19 16 M-5 1 Q-15 -4 -20 -13" /></g>
      <g className="botanical-stamens" fill="none" stroke="#6A3D5A" strokeWidth=".55" strokeLinecap="round"><path d="M0 1 Q-3 -4 -5 -8 M0 1 Q1 -5 2 -9 M0 1 Q5 -4 8 -5 M0 1 Q6 2 9 4 M0 1 Q3 6 3 9 M0 1 Q-4 6 -7 7 M0 1 Q-6 0 -9 -2"/><path d="M-5 -8h.1 M2 -9h.1 M8 -5h.1 M9 4h.1 M3 9h.1 M-7 7h.1 M-9 -2h.1" strokeWidth="1.7"/></g><circle r="2.5" fill="#6A3D5A" opacity=".8"/>
    </>;
}

function Blossom({ bloom, shapeId }: { bloom: Bloom; shapeId: string }) {
  const { x, y, scale, rotate, kind = "open" } = bloom;
  return <g className={`botanical-blossom botanical-${kind}`} transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}>
    <g className="botanical-blossom-ambient"><g className="botanical-blossom-opening">
      <use className="botanical-blossom-shape" href={`#${shapeId}-${kind === "bud" ? "bud" : "open"}`} />
    </g></g>
  </g>;
}

export function BotanicalArtwork() {
  const id = useId();
  return <div className="botanical-artwork" aria-hidden="true">
    {branches.map((branch) => <svg key={branch.name} className={`botanical-corner botanical-${branch.name}`} viewBox="-280 -150 560 300" focusable="false">
      <defs><radialGradient id={`${id}-${branch.name}`} cx="48%" cy="53%" r="65%"><stop stopColor="#D5A6B7"/><stop offset=".48" stopColor="#EFD7DC"/><stop offset="1" stopColor="#FAF7F2"/></radialGradient>
        <g id={`${id}-${branch.name}-open`}><BlossomShape kind="open" wash={`${id}-${branch.name}`} /></g>
        <g id={`${id}-${branch.name}-bud`}><BlossomShape kind="bud" wash={`${id}-${branch.name}`} /></g>
        <mask id={`${id}-${branch.name}-growth`} maskUnits="userSpaceOnUse" x="-280" y="-150" width="560" height="300">
          <path className="botanical-main-growth" d={growthPaths[branch.name]} pathLength="1" fill="none" stroke="white" strokeWidth="12" strokeLinecap="round" />
        </mask>
      </defs>
      <g className="botanical-root-anchor">
        <g className="botanical-branch-ambient"><g className="botanical-main-branch" mask={`url(#${id}-${branch.name}-growth)`}><path d={branch.main} fill="#6A3D5A" opacity=".8" /></g>
        <g className="botanical-secondary-branches" fill="none" stroke="#6A3D5A" strokeWidth="1.35" strokeLinecap="round" opacity=".75">{branch.twigs.map(path => <path key={path} d={path} pathLength="1"/>)}</g>
        <g className="botanical-leaves" fill="#C8A8B8" stroke="#6A3D5A" strokeWidth=".55" opacity=".75">{branch.leaves.map(path => <path key={path} d={path}/>)}</g>
        {branch.blooms.map((b, i) => <Blossom key={i} bloom={b} shapeId={`${id}-${branch.name}`}/>)}
        </g>
      </g>
    </svg>)}
  </div>;
}
