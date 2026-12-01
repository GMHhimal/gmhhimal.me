/**
 * The HH monogram, traced from the logo artwork (441 × 557 units).
 * Two H shapes stacked: the top one with its bar low, the bottom one with its bar high.
 */
export const LOGO_W = 441
export const LOGO_H = 557

/** Outline polygons (one per H), clockwise, in logo units (y down). */
export const LOGO_POLYS: [number, number][][] = [
  [
    [0, 0], [90, 0], [90, 140], [350, 140], [350, 0], [441, 0],
    [441, 273], [350, 273], [350, 211], [90, 211], [90, 273], [0, 273],
  ],
  [
    [0, 297], [90, 297], [90, 350], [350, 350], [350, 297], [441, 297],
    [441, 557], [350, 557], [350, 419], [90, 419], [90, 557], [0, 557],
  ],
]

export const LOGO_PATH = LOGO_POLYS.map((p) => 'M' + p.map(([x, y]) => `${x} ${y}`).join('L') + 'Z').join('')

/** Draw the logo on a 2D canvas, centred at (cx, cy) with the given height. */
export function drawLogo(g: CanvasRenderingContext2D, cx: number, cy: number, height: number) {
  const s = height / LOGO_H
  g.beginPath()
  for (const poly of LOGO_POLYS) {
    poly.forEach(([x, y], i) => {
      const px = cx + (x - LOGO_W / 2) * s
      const py = cy + (y - LOGO_H / 2) * s
      if (i === 0) g.moveTo(px, py)
      else g.lineTo(px, py)
    })
    g.closePath()
  }
}

/** The same mark as a data-URI SVG (favicon). */
export const logoSvg = (fill = '#19C463') =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-60 -2 561 561"><path fill="${fill}" d="${LOGO_PATH}"/></svg>`
