// A long row of fine lines, one per passage. Height is the score; a gap marks a new document.
// Passages that were kept turn gold, and the one that answers is drawn thicker.
export function paper(g, H, list, { ink = '#12201a', soft = .34, lean = () => 0 }) {
  g.lineCap = 'round';
  for (const s of list) {
    if (s.h < 1) continue; const b = lean(s) * .5, y = H - s.h;
    g.globalAlpha = s.kind ? 1 : soft + .5 * Math.min(1, s.h / (H * .6)); g.strokeStyle = s.kind ? '#e0a81c' : ink; g.lineWidth = s.kind === 2 ? 5 : s.kind ? 3 : 1.5;
    g.beginPath(); g.moveTo(s.x, H + 2); g.quadraticCurveTo(s.x, H - s.h * .5, s.x + b, y); g.stroke();
    g.fillStyle = g.strokeStyle; g.beginPath(); g.arc(s.x + b, y, s.kind === 2 ? 5 : s.kind ? 3.4 : 1.9, 0, 7); g.fill();
    s.tx = s.x + b; s.ty = y;
  }
  g.globalAlpha = 1;
}
