type Flower = {
  x: number;
  y: number;
  size: number;
  angle: number;
  delay: number;
  bud?: boolean;
};

type Twig = {
  x: number;
  y: number;
  path: string;
  delay: number;
  flower: Flower;
  leaf?: string;
};

type Corner = {
  name: string;
  orientation: string;
  path: string;
  delay: number;
  period: number;
  sway: number;
  tip: Flower;
  twigs: Twig[];
};

// Each drawing starts at its own corner. Twig coordinates are local to the
// junction, so a twig, its foliage and its flower can move as one piece.
export const botanicalCorners: Corner[] = [
  {
    name: "top-left", orientation: "", delay: 500, period: 11, sway: 1.2,
    path: "M-5 0 C22 4 40 23 66 35 S116 47 139 64 S162 88 186 96",
    tip: { x: 186, y: 96, size: .49, angle: -17, delay: 1450 },
    twigs: [
      { x: 66, y: 35, path: "M0 0 Q10 18 9 46", delay: 920,
        flower: { x: 9, y: 46, size: .73, angle: 23, delay: 1340 },
        leaf: "M4 21 Q-12 10 -17 17 Q-10 26 4 21Z" },
      { x: 139, y: 64, path: "M0 0 Q13 -5 28 -28", delay: 1090,
        flower: { x: 28, y: -28, size: .62, angle: -26, delay: 1510 } },
      { x: 139, y: 64, path: "M0 0 Q4 12 0 26", delay: 1140,
        flower: { x: 0, y: 26, size: .65, angle: 20, delay: 1570, bud: true } },
    ],
  },
  {
    name: "top-right", orientation: "translate(250 0) scale(-1 1)", delay: 730, period: 14, sway: -.9,
    path: "M-4 0 C20 9 23 39 48 54 S98 60 122 77 S157 93 184 86",
    tip: { x: 184, y: 86, size: .52, angle: 16, delay: 1670 },
    twigs: [
      { x: 48, y: 54, path: "M0 0 Q20 -6 37 -27", delay: 1040,
        flower: { x: 37, y: -27, size: .61, angle: -8, delay: 1460 },
        leaf: "M18 -10 Q26 -6 36 -11 Q28 -17 18 -10Z" },
      { x: 122, y: 77, path: "M0 0 Q11 13 8 38", delay: 1310,
        flower: { x: 8, y: 38, size: .81, angle: 25, delay: 1730 } },
    ],
  },
  {
    name: "bottom-left", orientation: "translate(0 150) scale(1 -1)", delay: 750, period: 13, sway: 1.5,
    path: "M-6 0 C24 15 54 44 83 52 S134 69 153 84 S189 111 215 105",
    tip: { x: 215, y: 105, size: .7, angle: 28, delay: 1690 },
    twigs: [
      { x: 83, y: 52, path: "M0 0 Q-8 25 9 53", delay: 1060,
        flower: { x: 9, y: 53, size: .92, angle: -8, delay: 1480 },
        leaf: "M0 18 Q-24 18 -29 31 Q-10 31 0 18Z" },
      { x: 83, y: 52, path: "M0 0 Q26 -14 54 -13", delay: 1110,
        flower: { x: 54, y: -13, size: .72, angle: 16, delay: 1530 } },
      { x: 153, y: 84, path: "M0 0 Q-3 22 10 42", delay: 1290,
        flower: { x: 10, y: 42, size: .64, angle: -24, delay: 1710, bud: true },
        leaf: "M2 24 Q-17 24 -22 38 Q-6 37 2 24Z" },
      { x: 153, y: 84, path: "M0 0 Q23 -6 48 -29", delay: 1340,
        flower: { x: 48, y: -29, size: .56, angle: -21, delay: 1760 } },
    ],
  },
  {
    name: "bottom-right", orientation: "translate(250 150) scale(-1 -1)", delay: 540, period: 16, sway: -1.3,
    path: "M-5 0 C24 13 38 38 68 44 S111 48 132 63 S154 100 182 112",
    tip: { x: 182, y: 112, size: .56, angle: 20, delay: 1510 },
    twigs: [
      { x: 68, y: 44, path: "M0 0 Q0 20 17 43", delay: 950,
        flower: { x: 17, y: 43, size: .86, angle: -12, delay: 1370 },
        leaf: "M7 26 Q-15 28 -20 40 Q-6 40 7 26Z" },
      { x: 132, y: 63, path: "M0 0 Q28 -5 51 6", delay: 1150,
        flower: { x: 51, y: 6, size: .68, angle: 8, delay: 1570 } },
    ],
  },
];
