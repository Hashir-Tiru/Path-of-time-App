const assert = require("node:assert/strict");
function stage(phase, fraction){ const interval=Math.min(5,Math.floor(fraction*6)); return (phase==="day"?0:6)+interval+(fraction*6-interval); }
assert.equal(stage("day",0),0);
assert.equal(stage("day",1/6),1);
assert.equal(stage("day",5/6),5);
assert.equal(stage("night",0),6);
assert.equal(stage("night",1/6),7);
assert.ok(stage("night",0.999999)<12);
assert.equal(stage("night",0.999999)>11,true);
console.log("Solar-cycle stage mapping tests passed.");
