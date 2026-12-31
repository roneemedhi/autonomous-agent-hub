import assert from "node:assert";
// WCAG AA contrast for the semantic pairs used in both themes.
function lum(hex) {
  const c = hex.replace('#','').match(/../g).map((v) => { v = parseInt(v,16)/255;
    return v <= 0.03928 ? v/12.92 : Math.pow((v+0.055)/1.055, 2.4); });
  return 0.2126*c[0] + 0.7152*c[1] + 0.0722*c[2];
}
function ratio(a,b) { const x=lum(a), y=lum(b); return (Math.max(x,y)+0.05)/(Math.min(x,y)+0.05); }
const pairs = [["#475569","#ffffff"],["#475569","#f5f6f8"],["#92400e","#fff5df"],["#1d4ed8","#edf4ff"],["#065f46","#eaf7f1"],["#c3cedd","#182331"],["#f8fafc","#16202e"],["#cbd5e1","#16202e"],["#fcd34d","#451a03"],["#93c5fd","#172554"]];
for (const [fg,bg] of pairs) assert.ok(ratio(fg,bg) >= 4.5, `${fg} on ${bg} = ${ratio(fg,bg).toFixed(2)}`);
console.log("autonomous-agent-hub theme contrast tests passed");
