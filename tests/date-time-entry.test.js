const assert = require("node:assert/strict");
function parseDateEntry(value){
 const v=String(value||"").trim();let y,m,d,match;
 if((match=v.match(/^(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{4})$/))){d=+match[1];m=+match[2];y=+match[3];}
 else if((match=v.match(/^(\d{4})-(\d{2})-(\d{2})$/))){y=+match[1];m=+match[2];d=+match[3];}
 else {const digits=v.replace(/\D/g,"");if(!/^\d{8}$/.test(digits))return null;d=+digits.slice(0,2);m=+digits.slice(2,4);y=+digits.slice(4,8);}
 const check=new Date(Date.UTC(y,m-1,d));if(check.getUTCFullYear()!==y||check.getUTCMonth()!==m-1||check.getUTCDate()!==d)return null;
 return `${String(y).padStart(4,"0")}-${String(m).padStart(2,"0")}-${String(d).padStart(2,"0")}`;
}
function parseTimeEntry(value){
 const v=String(value||"").trim().toLowerCase().replace(/\s+/g,"");if(!v)return null;
 let h,m,ap,match;
 if((match=v.match(/^(\d{1,2}):?(\d{2})(a|p|am|pm)$/))){h=+match[1];m=+match[2];ap=match[3][0];}
 else if((match=v.match(/^(\d{1,2})(a|p|am|pm)$/))){h=+match[1];m=0;ap=match[2][0];}
 else if((match=v.match(/^(\d{1,2}):(\d{2})$/))){h=+match[1];m=+match[2];if(h>23||m>59)return null;return `${String(h).padStart(2,"0")}:${String(m).padStart(2,"0")}`;}
 else return null;
 if(h<1||h>12||m>59)return null;h=(h%12)+(ap==="p"?12:0);
 return `${String(h).padStart(2,"0")}:${String(m).padStart(2,"0")}`;
}
assert.equal(parseDateEntry("18/11/1984"),"1984-11-18");
assert.equal(parseDateEntry("18111984"),"1984-11-18");
assert.equal(parseDateEntry("31121999"),"1999-12-31");
assert.equal(parseDateEntry("31/02/1984"),null);
assert.equal(parseDateEntry("1984-11-18"),"1984-11-18");
assert.equal(parseTimeEntry("05:55 PM"),"17:55");
assert.equal(parseTimeEntry("555p"),"17:55");
assert.equal(parseTimeEntry("0555p"),"17:55");
assert.equal(parseTimeEntry("5a"),"05:00");
assert.equal(parseTimeEntry("1230p"),"12:30");
assert.equal(parseTimeEntry("5:55a"),"05:55");
assert.equal(parseTimeEntry("12:00 AM"),"00:00");
assert.equal(parseTimeEntry("12:00 PM"),"12:00");
assert.equal(parseTimeEntry("17:55"),"17:55");
assert.equal(parseTimeEntry("17:75"),null);
console.log("Date/time entry-format regression tests passed.");
