(function(){
function financing(o,system=o.system){
 const {price,entry,entryType=0,term,termType=0,interest,interestPeriod=0,fees=0,monthlyFee=0}=o;
 const n=term*(termType?12:1), down=entryType?price*entry/100:entry;
 if(![price,entry,term,interest,fees,monthlyFee].every(Number.isFinite)||price<=0||entry<0||down>=price||!Number.isInteger(n)||n<1||n>1200||interest<0||fees<0||monthlyFee<0)throw Error('Confira a entrada, o prazo e os valores. A entrada deve ser menor que o preço.');
 const principal=price-down, rate=interestPeriod?Math.expm1(Math.log1p(interest/100)/12):interest/100;
 const fixed=rate===0?principal/n:principal*rate/(-Math.expm1(-n*Math.log1p(rate)));
 const log=Math.log1p(rate), den=-Math.expm1(-n*log);
 let balance=principal, rows=[], totalInterest=0,total=0;
 for(let i=1;i<=n;i++){
  const interestValue=balance*rate;
  // Closed-form Price amortization avoids subtracting nearly equal payment and interest.
  const amort=system===0?(i===n?balance:principal/n):rate===0?principal/n:fixed*Math.exp(-(n-i+1)*log);
  balance=system===0?Math.max(0,balance-amort):i===n?0:rate===0?principal*(n-i)/n:principal*(-Math.expm1(-(n-i)*log))/den;
  const payment=(system===0?amort+interestValue:fixed)+monthlyFee;
  rows.push({month:i,payment,interest:interestValue,amort,balance,fee:monthlyFee});
  totalInterest+=interestValue;total+=payment;
 }
 if(!Number.isFinite(total))throw Error('Valor fora dos limites da simulação.');
 return {principal,down,rate,n,rows,totalInterest,total,acquisition:down+fees+total,fees:fees+n*monthlyFee,system};
}
// Keep unrounded analytical model for reference; user-facing cash schedule reconciles minor units.
function financingSchedule(o,system=o.system,digits=globalThis.fcPrecision.digits()){
 const P=globalThis.fcPrecision, scale=10**digits, minor=x=>P.minor(x,digits), check=x=>{P.guard(x/scale,digits);return x};
 const base=financing(o,system);
 const ratio=x=>{const [m,e='0']=String(x).split('e'),[w,f='']=m.split('.');let a=BigInt(w+f),b=1n,k=Number(e)-f.length;if(k>=0)a*=10n**BigInt(k);else b=10n**BigInt(-k);return [a,b]};
 const roundRatio=(a,b)=>Number((2n*a+b)/(2n*b));
 const gcd=(a,b)=>{while(b){const t=a%b;a=b;b=t}return a};
 const price=minor(o.price);let down=minor(base.down);
 if(o.entryType){const [a,b]=ratio(o.price),[c,d]=ratio(o.entry);down=roundRatio(a*c*BigInt(scale),b*d*100n)}
 const principal=price-down;
 if(principal<=0)throw Error('Confira a entrada, o prazo e os valores. A entrada deve ser menor que o preço.');
 const upfront=minor(o.fees||0),fee=minor(o.monthlyFee||0);
 const model=financing({...o,price:principal/scale,entry:0,entryType:0,fees:0,monthlyFee:0},system);
 let balance=principal,total=0,totalInterest=0;const rows=[];
 const [ra,rb]=ratio(model.rate<1e-20?0:(o.interestPeriod?model.rate:o.interest)), rd=o.interestPeriod?rb:rb*100n, divisor=gcd(ra,rd), rn=ra/divisor, den=rd/divisor;
 const A=den+rn,B=den,nn=BigInt(model.n);
 const full=system!==0&&rn!==0n?A**nn:0n, start=system!==0&&rn!==0n?B**nn:0n, difference=full-start;let mixed=start;
 for(const row of model.rows){
   let target;
   if(system===0||rn===0n)target=roundRatio(BigInt(principal)*BigInt(model.n-row.month),nn);
   else {mixed=mixed/B*A;target=roundRatio(BigInt(principal)*(full-mixed),difference);}
   const next=row.month===model.n?0:Math.min(balance,Math.max(0,target));
   const amort=balance-next,interest=roundRatio(BigInt(balance)*rn,den),payment=check(amort+interest+fee);
   balance=next;total=check(total+payment);totalInterest=check(totalInterest+interest);
   rows.push({month:row.month,payment:payment/scale,interest:interest/scale,amort:amort/scale,balance:balance/scale,fee:fee/scale});
 }
 return {...base,principal:principal/scale,down:down/scale,rows,total:total/scale,totalInterest:totalInterest/scale,fees:check(upfront+fee*base.n)/scale,acquisition:check(down+upfront+total)/scale};
}
globalThis.financing=financing;globalThis.financingSchedule=financingSchedule;
})();
