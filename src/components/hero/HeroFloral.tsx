import { useId, type CSSProperties } from "react";
import { botanicalCorners } from "./botanical-corners";
import { FloralMotionControl } from "./FloralMotionControl";

type Corner = (typeof botanicalCorners)[number];
type Flower = Corner["tip"];

function Blossom({ flower, petalId }: { flower: Flower; petalId: string }) {
  const { x, y, size, angle, delay, bud } = flower;
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle}) scale(${size})`}>
      <g className="floral-bloom" style={{ "--bloom-delay": `${delay}ms` } as CSSProperties}>
        {bud ? (
          <>
            <path className="floral-bud" d="M0 2 C-7 -1 -10 -13 -4 -19 C2 -24 9 -17 8 -10 C7 -4 4 1 0 2Z" />
            <path className="floral-sepal" d="M0 3 Q-6 0 -7 -8 Q-3 -4 0 -3 Q4 -4 8 -9 Q7 0 0 3Z" />
          </>
        ) : (
          <>
            {[0, 70, 145, 217, 288].map((rotation) => (
              <use key={rotation} href={`#${petalId}`} transform={`rotate(${rotation})`} />
            ))}
            <path className="floral-stamens" d="M0 0 Q-1 -5 -4 -9 M0 0 Q2 -7 5 -11 M0 0 Q5 -3 10 -4 M0 0 Q4 4 7 8 M0 0 Q-3 4 -6 7 M0 0 Q-6 1 -10 -2" />
            <path className="floral-anthers" d="M-4 -9h.1 M5 -11h.1 M10 -4h.1 M7 8h.1 M-6 7h.1 M-10 -2h.1" />
            <circle className="floral-center" r="2.9" />
          </>
        )}
      </g>
    </g>
  );
}

function BotanicalCorner({ corner }: { corner: Corner }) {
  const petalId = useId();
  const style = {
    "--stem-delay": `${corner.delay}ms`,
    "--sway-period": `${corner.period}s`,
    "--sway-angle": `${corner.sway}deg`,
  } as CSSProperties;

  return (
    <div className={`floral-corner floral-${corner.name}`} style={style}>
      <svg viewBox="0 0 250 150" focusable="false">
        <defs>
          <g id={petalId}>
            <path className="floral-petal" d="M0 1 C-7 -3 -14 -12 -12 -21 C-11 -28 -4 -31 0 -26 C3 -31 12 -29 14 -22 C17 -13 8 -4 0 1Z" />
            <path className="floral-petal-vein" d="M0 -2 Q-4 -13 -2 -22 M2 -3 Q6 -11 8 -17" />
          </g>
        </defs>
        <g transform={corner.orientation || undefined}>
          <path className="floral-stem floral-primary" pathLength="1" d={corner.path} />
          {corner.twigs.map(({ x, y, path, delay, flower, leaf }) => (
            <g key={path} transform={`translate(${x} ${y})`}>
              <g className="floral-twig" style={{ "--twig-delay": `${delay}ms` } as CSSProperties}>
                <path className="floral-stem floral-secondary" pathLength="1" d={path} />
                {leaf && <path className="floral-leaf" d={leaf} />}
                <Blossom flower={flower} petalId={petalId} />
              </g>
            </g>
          ))}
          <Blossom flower={corner.tip} petalId={petalId} />
        </g>
      </svg>
    </div>
  );
}

export function HeroFloral() {
  return (
    <>
      <div className="hero-floral" aria-hidden="true">
        {botanicalCorners.map((corner) => <BotanicalCorner key={corner.name} corner={corner} />)}
      </div>
      <FloralMotionControl />
    </>
  );
}
