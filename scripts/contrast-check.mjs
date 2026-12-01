/* FEAT-005 dev-only: WCAG contrast check of design-token text/surface pairs. */
function lum(hex) {
  const c = [1, 3, 5].map((i) => {
    let v = parseInt(hex.slice(i, i + 2), 16) / 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
}
function ratio(a, b) {
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
}
const pairs = [
  ["cand ink-muted #5e636b on paper-deep", "#5e636b", "#eeede7"],
  ["cand ink-muted #5e636b on paper", "#5e636b", "#f7f6f2"],
  ["cand ink-muted #5e636b on white", "#5e636b", "#ffffff"],
  ["cand accent #1d4ed8 on paper", "#1d4ed8", "#f7f6f2"],
  ["cand accent #1d4ed8 on paper-deep", "#1d4ed8", "#eeede7"],
  ["cand accent #1d4ed8 on white", "#1d4ed8", "#ffffff"],
  ["white on #1d4ed8", "#ffffff", "#1d4ed8"],
  ["cand accent #1d4ed8 on accent/10-over-paper (~#e8ecf4)", "#1d4ed8", "#e8ecf4"],
  ["cand accent-deep #1e40af on paper", "#1e40af", "#f7f6f2"],
  ["cand accent-deep #1e40af on paper-deep", "#1e40af", "#eeede7"],
  ["white on #1e40af", "#ffffff", "#1e40af"],
];
for (const [name, f, b] of pairs) console.log(`${ratio(f, b).toFixed(2)}  ${name}`);

