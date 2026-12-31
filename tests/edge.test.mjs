import assert from "node:assert";
import { clampNumber, formatDuration, formatMoney, sanitizeRuns } from "../artifacts/agent-platform/src/logic.js";
assert.equal(clampNumber(-50), 0); assert.equal(clampNumber(2000000), 1000000);
assert.equal(clampNumber(NaN), 0); assert.equal(clampNumber(Infinity), 0);
assert.equal(formatMoney(NaN), "$0.0000"); assert.equal(formatMoney(-50), "$0.0000");
assert.equal(formatMoney(2000000), "$1000000.0000");
assert.equal(formatDuration(-50), "00:00"); assert.equal(formatDuration(2000000), "5999:59");
const runs = sanitizeRuns([{ id: 5, title: "x".repeat(5000), status: "HACK", approval: "yes",
  color: "red", stage: 99, runtimeSeconds: 2000000, ratePerSecond: 500,
  prompt: "p".repeat(50000) }, null, "junk"]);
assert.equal(runs[0].status, "Completed"); assert.equal(runs[0].approval, "none");
assert.equal(runs[0].stage, 5); assert.equal(runs[0].runtimeSeconds, 36000);
assert.equal(runs[0].ratePerSecond, 1); assert.equal(runs[0].prompt.length, 10000);
assert.equal(runs[0].title.length, 300);
assert.equal(runs[1].title, "Interactive demo task");
assert.deepEqual(sanitizeRuns("nope"), []);
assert.equal(sanitizeRuns(Array(500).fill({})).length, 200);
console.log("autonomous-agent-hub edge tests passed");
