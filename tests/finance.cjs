const assert=require('node:assert/strict');require('../dist/finance.js');
const base={price:500000,entry:100000,term:360,interest:10,interestPeriod:1,system:0};
const near=(a,b,e=.00001)=>assert.ok(Math.abs(a-b)<e, a+' != '+b);
let s=financing(base),p=financing(base,1);
near(s.principal,400000);near(s.rows.at(-1).balance,0);near(p.rows.at(-1).balance,0);
near(s.totalInterest,400000*s.rate*(361)/2);near(s.rows[0].payment,400000/360+400000*s.rate);
near(p.rows[0].payment,p.rows.at(-1).payment);assert.ok(s.total<p.total);
for(const r of [p,s]){near(r.rows.reduce((t,x)=>t+x.amort,0),r.principal);near(r.total,r.principal+r.totalInterest);assert.equal(r.rows.length,360);}
let z=financing({...base,entry:20,entryType:1,term:30,termType:1,interest:0,fees:1000,monthlyFee:20},1);
near(z.principal,400000);near(z.totalInterest,0);near(z.acquisition,508200);
assert.throws(()=>financing({...base,entry:500000}));assert.throws(()=>financing({...base,term:0}));assert.throws(()=>financing({...base,interest:-1}));
console.log('Financiamento: 17 verificações aprovadas');
