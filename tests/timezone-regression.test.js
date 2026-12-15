const assert = require("node:assert/strict");
function zonedDateTimeParts(instant,zone){
 const parts=Object.fromEntries(new Intl.DateTimeFormat("en-CA",{timeZone:zone,year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(instant).map(x=>[x.type,x.value]));
 return {year:+parts.year,month:+parts.month,day:+parts.day,hour:+parts.hour,minute:+parts.minute};
}
function makeBirthDate(dateStr,timeStr,zone){
 const [Y,M,D]=dateStr.split("-").map(Number),[h,m]=timeStr.split(":").map(Number);
 let guess=Date.UTC(Y,M-1,D,h,m);
 for(let i=0;i<5;i++){
  const p=Object.fromEntries(new Intl.DateTimeFormat("en-CA",{timeZone:zone,year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(new Date(guess)).map(x=>[x.type,x.value]));
  guess+=Date.UTC(Y,M-1,D,h,m)-Date.UTC(+p.year,+p.month-1,+p.day,+p.hour,+p.minute);
 }
 return new Date(guess);
}
function ageAt(birth,now,zone){
 const b=zonedDateTimeParts(birth,zone),n=zonedDateTimeParts(now,zone);let years=n.year-b.year;
 const make=(y)=>makeBirthDate(`${y}-${String(b.month).padStart(2,"0")}-${String(b.day).padStart(2,"0")}`,`${String(b.hour).padStart(2,"0")}:${String(b.minute).padStart(2,"0")}`,zone);
 if(now<make(n.year))years--;
 const prev=make(b.year+years),next=make(b.year+years+1);
 const fraction=Math.max(0,Math.min(1,(now-prev)/(next-prev)));
 return {years,fraction,total:years+fraction};
}
const birth=makeBirthDate("1984-11-18","17:55","Asia/Kolkata");
const now=new Date("2026-12-15T05:30:00.000Z");
const expected=ageAt(birth,now,"Asia/Kolkata");
for(const browserZone of ["Asia/Kolkata","Europe/London","America/Los_Angeles"]){
 process.env.TZ=browserZone;
 const actual=ageAt(birth,now,"Asia/Kolkata");
 assert.deepEqual(actual,expected,`Age changed when browser timezone was ${browserZone}`);
}
const leapBirth=makeBirthDate("2000-02-29","12:00","America/New_York");
assert.ok(ageAt(leapBirth,new Date("2024-03-01T17:00:00Z"),"America/New_York").years>=24);
console.log("Timezone regression tests passed.");
